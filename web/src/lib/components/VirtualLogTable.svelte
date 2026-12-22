<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { NativeSelect } from '$lib/components/ui/input';
  import { Skeleton } from '$lib/components/ui/skeleton';
  import { Table } from '$lib/components/ui/table';
  import { registerCommand } from '$lib/keyboard-context';
  import { clampRow, type ActiveRow, type RowNavigator } from '$lib/row-navigation';
  import { get } from 'svelte/store';
  import { tick, untrack } from 'svelte';
  import { createVirtualizer, type Virtualizer, type Rect } from '@tanstack/svelte-virtual';
  import {
    DATE_FORMAT_OPTIONS,
    formatColumnValue,
    isDateColumnPath,
    resolveRowColumnValue,
    type ColumnConfig,
    type DateDisplayFormat,
  } from '$lib/columns';
  import type { ViewerController } from '$lib/transport/viewer-controller';
  import type { LogRow, RowPage } from '$lib/transport/types';
  import type { ViewerState } from '$lib/transport/viewer-state';
  import {
    OVERSCAN_ROWS,
    ROW_HEIGHT,
    WRAPPED_ROW_HEIGHT,
    segmentForRow,
    rebasedSegment,
    scrollOffsetForAnchor,
    tailSegment,
    type VirtualSegment,
  } from '$lib/virtual-window';

  let {
    viewer,
    controller,
    columns,
    rowLines = 1,
    onDateFormatChange,
    onColumnWidthsChange,
    activeRow = $bindable(),
    navigator = $bindable(),
    onReset,
    onOpenDetails,
  }: {
    viewer: ViewerState;
    controller: ViewerController;
    columns: readonly ColumnConfig[];
    rowLines?: 1 | 2;
    onColumnWidthsChange: (widths: number[]) => void;
    onDateFormatChange: (index: number, format: DateDisplayFormat) => void;
    activeRow?: ActiveRow;
    navigator?: RowNavigator;
    onReset: () => void;
    onOpenDetails: () => void;
  } = $props();
  let scrollElement = $state<HTMLTableSectionElement | null>(null);
  let headerElement = $state<HTMLTableSectionElement | null>(null);
  let viewportWidth = $state(0);
  let viewportHeight = $state(0);
  let horizontalOffset = $state(0);
  let lastVerticalOffset = 0;
  let viewportChanging = $state(false);
  const minimumColumnWidth = 144;

  let resize = $state<{ index: number; pointerId: number; startX: number; startWidth: number }>();
  let segmentBase = $state(0n);
  let segmentCount = $state(0);
  let programmaticScroll = $state(false);
  let resumePending = $state(false);
  let activeSnapshot = '';
  let identity = '';
  let wasFollowing = false;
  let navigationSequence = 0;
  let selectionPaused = $state(false);
  let pendingFocus = $state<{ sequence: number; origin: Element | null }>();
  let moveSequence = 0;
  let measuredRowHeight = ROW_HEIGHT;
  let rowHeight = $derived(rowLines === 2 ? WRAPPED_ROW_HEIGHT : ROW_HEIGHT);

  let total = $derived(viewer.displayed ? BigInt(viewer.displayed.snapshot.matchedCount) : 0n);
  let rowsByOffset = $derived(indexPages(viewer.displayed?.pages ?? []));
  let widths = $derived(columns.map(column => column.width));
  let gridTemplate = $derived(widths.map(width => width === undefined ? 'minmax(12rem, 1fr)' : `${width}px`).join(' '));
  let minimumTableWidth = $derived(`calc(${widths.map(width => width === undefined ? '12rem' : `${width}px`).join(' + ') || '0px'})`);
  let tableWidth = $derived(widths.length > 0 && widths.every(width => width !== undefined)
    ? minimumTableWidth
    : `max(${viewportWidth}px, ${minimumTableWidth})`);

  const virtualizer = createVirtualizer<HTMLTableSectionElement, HTMLTableRowElement>({
    count: 0,
    getScrollElement: () => scrollElement ?? null,
    estimateSize: () => ROW_HEIGHT,
    overscan: OVERSCAN_ROWS,
    observeElementRect: observeViewport,
  });

  // Keep the headless virtualizer synchronized with Svelte-owned segment state.
  $effect(() => {
    const count = segmentCount;
    const base = segmentBase;
    const element = scrollElement;
    const height = rowHeight;
    get(virtualizer).setOptions({
      count,
      getScrollElement: () => element ?? null,
      estimateSize: () => height,
      overscan: OVERSCAN_ROWS,
      getItemKey: index => (base + BigInt(index)).toString(),
    });
    untrack(() => {
      if (height === measuredRowHeight) return;
      const previousHeight = measuredRowHeight;
      measuredRowHeight = height;
      void updateRowHeight(previousHeight, height);
    });
  });

  const keyboard = registerCommand({ id: 'rows.preview', label: 'Open row preview', bindings: ['Shift+Enter'],
    scope: () => scrollElement ?? undefined, when: () => !!activeRow, handler: () => onOpenDetails() });
  for (const [suffix, key, delta] of [['up', 'ArrowUp', -1n], ['down', 'ArrowDown', 1n], ['pageUp', 'PageUp', -10n], ['pageDown', 'PageDown', 10n]] as const) {
    registerCommand({ id: `rows.${suffix}`, label: `Move ${delta} rows`, bindings: [key], scope: () => scrollElement ?? undefined,
      repeat: true, when: () => total > 0n, handler: () => navigate((activeRow?.offset ?? total - 1n) + delta, true) });
    registerCommand({ id: `rows.global.${suffix}`, label: `Move ${delta} rows globally`,
      bindings: [`Ctrl+Alt+${delta === -10n || delta === 10n ? 'Shift+' : ''}${delta < 0n ? 'ArrowUp' : 'ArrowDown'}`],
      repeat: true, allowInInput: true, when: () => total > 0n,
      handler: () => navigate((activeRow?.offset ?? total - 1n) + delta, false) });
  }
  $effect(() => {
    navigator = { navigate, focus: async () => { if (activeRow) await navigate(activeRow.offset, true); } };
    return () => { navigator = undefined; navigationSequence++; };
  });

  // A replacement query starts at its newest result. Ordinary tail updates retain editor focus.
  $effect(() => {
    const displayed = viewer.displayed;
    const token = displayed?.snapshot.snapshotToken ?? '';
    const following = viewer.following;
    const count = total;
    const resumed = following && !wasFollowing;
    wasFollowing = following;
    if (token === activeSnapshot && !resumed) return;
    activeSnapshot = token;
    untrack(() => {
      const sequence = ++navigationSequence;
      const nextIdentity = displayed ? `${displayed.queryId}:${displayed.snapshot.generationId}` : '';
      if (nextIdentity !== identity) { identity = nextIdentity; selectionPaused = false; onReset(); }
      if (!displayed || count === 0n) {
        activeRow = undefined;
        void moveSegment({ base: 0n, count: 0 }, 'start');
        return;
      }
      const origin = document.activeElement;
      const ownedFocus = !!scrollElement?.contains(origin);
      const offset = following ? count - 1n : clampRow(activeRow?.offset ?? count - 1n, count)!;
      activeRow = { queryId: displayed.queryId, generationId: displayed.snapshot.generationId, offset, row: rowsByOffset.get(String(offset)) };
      if (ownedFocus) pendingFocus = { sequence, origin };
      void moveSegment(following ? tailSegment(count) : segmentForRow(count, offset), following ? 'end' : 'start');
    });
  });

  // Retain the active payload when its page rotates out of the bounded cache.
  $effect(() => {
    const active = activeRow;
    const row = active && rowsByOffset.get(String(active.offset));
    if (active && row && row.id !== active.row?.id) activeRow = { ...active, row };
  });
  const activeMounted = $derived(activeRow !== undefined && $virtualizer.getVirtualItems().some(item => segmentBase + BigInt(item.index) === activeRow!.offset));
  $effect.pre(() => {
    const keys = $virtualizer.getVirtualItems().map(item => String(segmentBase + BigInt(item.index)));
    const focused = document.activeElement as HTMLElement | null;
    if (focused && scrollElement?.contains(focused) && focused.dataset.offset && !keys.includes(focused.dataset.offset)) scrollElement.focus({ preventScroll: true });
  });

  // Scroll observers may publish the new range after tick(). Wait until the target
  // actually mounts, and abandon restoration if the user has focused another editor.
  $effect(() => {
    const request = pendingFocus;
    const offset = activeRow?.offset;
    if (!request || offset === undefined || !activeMounted) return;
    void tick().then(() => {
      if (request.sequence !== navigationSequence || pendingFocus?.sequence !== request.sequence || activeRow?.offset !== offset) return;
      const row = scrollElement?.querySelector<HTMLElement>(`[data-offset="${offset}"]`);
      if (!row) return;
      const focused = document.activeElement;
      if (focused === request.origin || scrollElement?.contains(focused) || (focused === document.body && request.origin && !request.origin.isConnected)) row.focus({ preventScroll: true });
      pendingFocus = undefined;
    });
  });

  async function navigate(requested: bigint, focus = false) {
    const displayed = viewer.displayed;
    const offset = clampRow(requested, total);
    if (!displayed || offset === undefined) return;
    const sequence = ++navigationSequence;
    const originalFocus = document.activeElement;
    const token = displayed.snapshot.snapshotToken;
    const current = () => sequence === navigationSequence && viewer.displayed?.snapshot.snapshotToken === token;
    selectionPaused = offset < total - 1n;
    // Also invalidate an in-flight resume when another navigation supersedes it.
    controller.pause();
    activeRow = { queryId: displayed.queryId, generationId: displayed.snapshot.generationId, offset, row: rowsByOffset.get(String(offset)) };
    const move = ++moveSequence;
    programmaticScroll = true;
    if (offset < segmentBase || offset >= segmentBase + BigInt(segmentCount)) {
      const segment = segmentForRow(total, offset);
      segmentBase = segment.base;
      segmentCount = segment.count;
    }
    await tick();
    if (!current()) return;
    get(virtualizer).scrollToIndex(Number(offset - segmentBase), { align: 'auto' });
    await controller.ensureRange(offset, offset + 1n);
    if (!current()) return;
    await tick();
    if (!current()) return;
    if (focus) pendingFocus = { sequence, origin: originalFocus };
    finishProgrammaticScroll(move);
    if (!selectionPaused) await controller.resume();
  }

  function resumeFromScroll() {
    if (!scrollElement || programmaticScroll || viewportChanging || !selectionPaused) return;
    if (segmentBase + BigInt(segmentCount) >= total && scrollElement.scrollTop + scrollElement.clientHeight >= scrollElement.scrollHeight - 1) {
      selectionPaused = false;
      void controller.resume();
    }
  }
  function handleScroll() {
    if (!scrollElement) return;
    horizontalOffset = scrollElement.scrollLeft;
    const movedDown = scrollElement.scrollTop > lastVerticalOffset;
    lastVerticalOffset = scrollElement.scrollTop;
    if (movedDown) resumeFromScroll();
  }

  // Translate the rendered range into data requests, rebases, and follow transitions.
  $effect(() => {
    const instance = $virtualizer;
    const range = instance.range;
    const items = instance.getVirtualItems();
    const base = segmentBase;
    const count = segmentCount;
    const matchedCount = total;
    const moving = programmaticScroll || viewportChanging;
    const following = viewer.following;
    if (moving || !viewer.displayed || !range || items.length === 0) return;

    const nextSegment = rebasedSegment(matchedCount, base, range.startIndex, range.endIndex);
    if (nextSegment.base !== base) {
      void rebase(nextSegment, range.startIndex);
      return;
    }

    const first = items[0];
    const last = items[items.length - 1];
    const start = base + BigInt(first.index);
    const endExclusive = minBigInt(matchedCount, base + BigInt(last.index + 1));
    void controller.ensureRange(start, endExclusive);

    const atTail = base + BigInt(range.endIndex + 1) >= matchedCount;
    if (following && !atTail) {
      controller.pause();
    } else if (!following && atTail && !selectionPaused && !resumePending) {
      resumePending = true;
      void controller.resume().finally(() => { resumePending = false; });
    }

    if (count === 0) scrollElement?.scrollTo({ top: 0 });
  });

  /** Measure usable space, excluding native scrollbars, for both header and virtualizer. */
  function observeViewport(instance: Virtualizer<HTMLTableSectionElement, HTMLTableRowElement>, callback: (rect: Rect) => void) {
    const element = instance.scrollElement;
    if (!element) return;
    let previousWidth = -1;
    let previousHeight = -1;
    let frame = 0;
    const measure = () => untrack(() => {
      const width = element.clientWidth;
      const height = element.clientHeight;
      horizontalOffset = element.scrollLeft;
      if (width === previousWidth && height === previousHeight) return;
      previousWidth = width;
      previousHeight = height;
      // A geometry change must not be mistaken for scrolling away from the live tail.
      viewportChanging = true;
      viewportWidth = width;
      viewportHeight = height;
      callback({ width, height });
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (viewer.following && segmentCount > 0 && !programmaticScroll) {
          instance.scrollToIndex(segmentCount - 1, { align: 'end' });
        }
        horizontalOffset = element.scrollLeft;
        frame = requestAnimationFrame(() => { viewportChanging = false; });
      });
    });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }

  /** Installs a segment and moves to its first or final logical row after DOM update. */
  async function moveSegment(segment: VirtualSegment, align: 'start' | 'end') {
    const sequence = ++moveSequence;
    programmaticScroll = true;
    segmentBase = segment.base;
    segmentCount = segment.count;
    await tick();
    if (sequence !== moveSequence) return;
    const instance = get(virtualizer);
    if (segment.count === 0) {
      scrollElement?.scrollTo({ top: 0 });
    } else {
      instance.scrollToIndex(align === 'end' ? segment.count - 1 : 0, { align });
    }
    finishProgrammaticScroll(sequence);
  }

  /** Rebuilds fixed row measurements while preserving the visible row or live tail. */
  async function updateRowHeight(previousHeight: number, height: number) {
    const sequence = ++moveSequence;
    const offset = scrollElement?.scrollTop ?? 0;
    const visibleIndex = Math.floor(offset / previousHeight);
    const intraRowOffset = Math.min(height - 1, offset % previousHeight);
    const following = viewer.following;
    programmaticScroll = true;
    const instance = get(virtualizer);
    instance.measure();
    await tick();
    if (sequence !== moveSequence) return;
    if (following && segmentCount > 0) {
      instance.scrollToIndex(segmentCount - 1, { align: 'end' });
    } else {
      scrollElement?.scrollTo({ top: visibleIndex * height + intraRowOffset });
    }
    finishProgrammaticScroll(sequence);
  }

  /** Replaces the browser-sized segment while preserving the visible logical anchor. */
  async function rebase(segment: VirtualSegment, visibleStart: number) {
    const sequence = ++moveSequence;
    const logicalAnchor = segmentBase + BigInt(visibleStart);
    const rawIntraRowOffset = (scrollElement?.scrollTop ?? 0) - visibleStart * rowHeight;
    const intraRowOffset = Math.max(0, Math.min(rowHeight - 1, rawIntraRowOffset));
    programmaticScroll = true;
    segmentBase = segment.base;
    segmentCount = segment.count;
    await tick();
    if (sequence !== moveSequence) return;
    scrollElement?.scrollTo({ top: scrollOffsetForAnchor(logicalAnchor, segment.base, intraRowOffset, rowHeight) });
    finishProgrammaticScroll(sequence);
  }

  /** Re-enables user-scroll behavior after the virtualizer observes a programmatic move. */
  function finishProgrammaticScroll(sequence: number) {
    requestAnimationFrame(() => {
      if (sequence === moveSequence) programmaticScroll = false;
    });
  }

  function handleRowClick(event: MouseEvent, row: LogRow | undefined, offset: bigint) {
    if (!row || event.button !== 0) return;
    void navigate(offset, true);
    if (event.shiftKey) { event.preventDefault(); onOpenDetails(); }
  }

  function preventShiftSelection(event: MouseEvent, row: LogRow | undefined) {
    if (row && event.shiftKey && event.button === 0) event.preventDefault();
  }

  // Capture actual flexible widths as well as explicitly resized columns.
  export function snapshotColumns(): ColumnConfig[] {
    const headers = headerElement?.querySelectorAll<HTMLElement>('[role="columnheader"]');
    return columns.map((column, index) => {
      const width = headers?.[index]?.getBoundingClientRect().width;
      return width && width >= minimumColumnWidth ? { ...column, width } : { ...column };
    });
  }

  // Freeze the rendered widths so dragging one column leaves its neighbors unchanged.
  function measureColumnWidths() {
    const measured = snapshotColumns().map(column => column.width ?? minimumColumnWidth);
    onColumnWidthsChange(measured);
    return measured;
  }

  function startResize(event: PointerEvent, index: number) {
    if (event.button !== 0 || resize) return;
    event.preventDefault();
    const measured = measureColumnWidths();
    (event.currentTarget as HTMLButtonElement).setPointerCapture(event.pointerId);
    resize = { index, pointerId: event.pointerId, startX: event.clientX, startWidth: measured[index] };
  }

  function moveResize(event: PointerEvent) {
    if (!resize || event.pointerId !== resize.pointerId) return;
    const width = Math.max(minimumColumnWidth, resize.startWidth + event.clientX - resize.startX);
    onColumnWidthsChange(columns.map((column, index) => index === resize!.index ? width : column.width ?? minimumColumnWidth));
  }

  function endResize(event: PointerEvent) {
    if (event.pointerId !== resize?.pointerId) return;
    resize = undefined;
    const handle = event.currentTarget as HTMLButtonElement;
    if (handle.hasPointerCapture(event.pointerId)) handle.releasePointerCapture(event.pointerId);
  }

  function resizeWithKeyboard(event: KeyboardEvent, index: number) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const measured = measureColumnWidths();
    measured[index] = Math.max(minimumColumnWidth, measured[index] + (event.key === 'ArrowRight' ? 16 : -16));
    onColumnWidthsChange(measured);
  }

  /** Builds the sparse logical-offset lookup used by currently mounted virtual rows. */
  function indexPages(pages: RowPage[]) {
    const rows = new Map<string, LogRow>();
    for (const page of pages) {
      const offset = BigInt(page.offset);
      for (let index = 0; index < page.rows.length; index++) {
        rows.set((offset + BigInt(index)).toString(), page.rows[index]);
      }
    }
    return rows;
  }

  function minBigInt(left: bigint, right: bigint) { return left < right ? left : right; }
</script>

<section class="fill" data-layout="frame" class:resizing={resize !== undefined} aria-label="Log output">
  <Table.Root role="table" data-layout="grow frame" class="logs" aria-label="Log records"
    aria-busy={viewer.pending !== undefined} aria-colcount={columns.length}
    style={`--table-width: ${tableWidth}; --table-columns: ${gridTemplate};`}>
    <Table.Header bind:ref={headerElement} role="rowgroup" data-spark-layer="1"
      class="log-header" style={`width: ${viewportWidth}px`}>
      <Table.Row role="row" style={`transform: translateX(${-horizontalOffset}px)`}>
        {#each columns as column, index (`${index}:${column.path}`)}
          <Table.HeaderCell data-layout="row" role="columnheader">
            <span data-layout="grow" class="truncate" title={column.path}>{column.path}</span>
            {#if isDateColumnPath(column.path)}
              <NativeSelect value={column.dateFormat} parts={{ control: { class: 'date-format' } }}
                onchange={event => onDateFormatChange(index, event.currentTarget.value as DateDisplayFormat)}
                aria-label={`Date display for ${column.path}`} title="Date display format">
                {#each DATE_FORMAT_OPTIONS as option}<option value={option.value}>{option.label}</option>{/each}
              </NativeSelect>
            {/if}
            <Button.Root variant="inline" class="resize-handle" data-active={resize?.index === index || undefined}
              aria-label={`Resize ${column.path} column`}
              onpointerdown={event => startResize(event, index)}
              onpointermove={moveResize} onpointerup={endResize}
              onpointercancel={endResize} onlostpointercapture={endResize}
              onkeydown={event => resizeWithKeyboard(event, index)} />
          </Table.HeaderCell>
        {/each}
      </Table.Row>
    </Table.Header>
    <Table.Body bind:ref={scrollElement} class="table-viewport" data-layout="grow"
      role="rowgroup" aria-label="Scrollable log records" tabindex={activeMounted ? -1 : 0}
      onscroll={handleScroll} onwheel={event => { if (event.deltaY > 0) resumeFromScroll(); }}
      style={`--virtual-height: ${$virtualizer.getTotalSize()}px`}>
      {#if !viewer.displayed || total === 0n}
        <Table.Row>
          <Table.Cell colspan={columns.length}>
            <div class="empty" style:width={`${viewportWidth}px`} style:min-height={`${viewportHeight}px`} role="status">
              {#if viewer.displayed}
                No log records.
              {:else if viewer.pending}
                Preparing logs{viewer.pending.progress === undefined ? '…' : `… ${Math.round(viewer.pending.progress * 100)}%`}
              {:else}
                Connecting…
              {/if}
            </div>
          </Table.Cell>
        </Table.Row>
      {:else}
        {#each $virtualizer.getVirtualItems() as item (item.key)}
          {@const logicalIndex = segmentBase + BigInt(item.index)}
          {@const row = rowsByOffset.get(logicalIndex.toString())}
          {@const isSelected = logicalIndex === activeRow?.offset}
          <Table.Row role="row" aria-busy={row === undefined} aria-current={isSelected ? 'true' : undefined}
            style={`height: ${item.size}px; transform: translateY(${item.start}px);`}
            data-offset={String(logicalIndex)} aria-keyshortcuts={keyboard.aria('Shift+Enter')}
            tabindex={isSelected ? 0 : -1}
            onmousedown={event => preventShiftSelection(event, row)}
            onclick={event => handleRowClick(event, row, logicalIndex)}>
            {#each columns as column, index (`${index}:${column.path}`)}
              {#if row}
                {@const value = resolveRowColumnValue(row, column.path)}
                {@const formatted = formatColumnValue(value, column.dateFormat)}
                <Table.Cell role="cell" data-layout="row" title={value === undefined ? 'Not present' : formatted}
                  aria-label={value === undefined ? `${column.path}: not present` : undefined}>
                  <span class={rowLines === 2 ? 'wrapped' : 'truncate'}>{formatted}</span>
                </Table.Cell>
              {:else}
                <Table.Cell role="cell" data-layout="row" aria-hidden="true"><Skeleton.Bar width="90%" /></Table.Cell>
              {/if}
            {/each}
          </Table.Row>
        {/each}
      {/if}
    </Table.Body>
  </Table.Root>
</section>

<style>
  /* Share column tracks across the translated header and the virtual body. */
  .fill :global(.logs) {
    --s-tabular--padding-block: 0;
    font-family: var(--font-family-mono);
  }
  .fill :global(.log-header) { flex: none; overflow: clip; }
  .fill :global(tr) {
    display: grid;
    width: var(--table-width);
    grid-template-columns: var(--table-columns);
  }
  .fill :global(th), .fill :global(td) {
    min-width: 0;
    font-size: var(--font-size-caption);
    line-height: var(--line-height-caption);
    border-right: var(--size-border) solid var(--color-border-divider);
  }
  .fill :global(th) { position: relative; height: calc(var(--size-row-min) + 2 * var(--space-unit)); }
  .fill :global(.date-format) { width: min(50%, 7rem); font-family: var(--font-family-ui); }
  .fill :global(.table-viewport) {
    display: block;
    position: relative;
    overflow: scroll;
    scrollbar-gutter: stable;
    overflow-anchor: none;
  }
  /* Reserve the full scroll extent without mounting off-screen records. */
  .fill :global(.table-viewport)::before {
    content: '';
    display: block;
    width: var(--table-width);
    height: var(--virtual-height);
  }
  .fill :global(tbody tr) { position: absolute; inset: 0 auto auto 0; }
  .fill :global(td[colspan]) { grid-column: 1 / -1; padding: 0; }
  .fill :global(tbody tr:hover) { background: var(--color-background-neutral-hover); }
  .fill :global(tr[aria-current]) { background: var(--color-background-selected); }
  .fill :global(tr:focus-visible) { outline: var(--size-border) solid var(--color-outline-focus); outline-offset: -1px; }
  .fill :global(td[aria-label]) { color: var(--color-text-secondary); }
  .wrapped {
    display: -webkit-box;
    line-clamp: 2;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    white-space: pre-wrap;
    overflow: hidden;
    overflow-wrap: anywhere;
  }
  .empty { position: sticky; left: 0; }
  .fill :global(.resize-handle) {
    position: absolute;
    inset: 0 0 0 auto;
    inline-size: 6px;
    block-size: 100%;
    cursor: col-resize;
    touch-action: none;
  }
  .fill :global(.resize-handle:is(:hover, :focus-visible, [data-active])) { background: var(--color-outline-focus); }
  .resizing, .resizing :global(*) { cursor: col-resize !important; user-select: none; }
</style>
