<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { JsonTreeView } from '$lib/components/ui/json-tree-view';
  import { ScrollArea } from '$lib/components/ui/scroll-area';
  import { StructuredList } from '$lib/components/ui/structured-list';
  import ChevronRight from '@tabler/icons-svelte-runes/icons/chevron-right';
  import X from '@tabler/icons-svelte-runes/icons/x';
  import { formatDetailColumnValue, resolveRowColumnValue, type ColumnConfig } from '$lib/columns';
  import type { JSONValue, LogRow } from '$lib/transport/types';

  let {
    row,
    error,
    columns,
    onClose,
  }: {
    row?: LogRow;
    error?: string;
    columns: readonly ColumnConfig[];
    onClose: () => void;
  } = $props();

  let fullEntry = $derived(formatDetailColumnValue(row?.fields ?? row?.message));
</script>

{#snippet jsonTree(data: JSONValue, label: string)}
  {#key row?.id}
    <JsonTreeView.Root {data} defaultExpandedDepth={1} lazyMount>
      <JsonTreeView.Tree aria-label={label}>
        {#snippet arrow()}<ChevronRight aria-hidden="true" />{/snippet}
      </JsonTreeView.Tree>
    </JsonTreeView.Root>
  {/key}
{/snippet}

<div data-layout="frame" data-density="sm" class="details fill">
  <header data-layout="row wide">
    <div data-layout="row wrap grow">
      <h2>Row details</h2>
      {#if row}<span class="muted" data-layout="push">Row {row.id}</span>{/if}
    </div>
    <Button variant="ghost" onclick={onClose} aria-label="Close row details" title="Close row details (Escape)">
      {#snippet icon()}<X />{/snippet}
    </Button>
  </header>
  <ScrollArea parts={{
    root: { 'data-layout': 'grow', class: 'detail-scroll' },
    viewport: { role: 'region', 'aria-label': 'Row contents' },
    content: { 'data-layout': 'column', class: 'detail-content', style: 'min-width: 0' },
  }}>
    {#if row}
      <StructuredList aria-label="Column values" showHeader={false} columns={[
        { key: 'name', label: 'Column', width: 'fit-content(32%)', hideStackedLabel: true },
        { key: 'value', label: 'Value', hideStackedLabel: true },
      ]}>
        {#each columns as column, index (`${index}:${column.path}`)}
          {@const value = resolveRowColumnValue(row, column.path)}
          {@const formatted = formatDetailColumnValue(value, column.dateFormat)}
          <StructuredList.Row data-json={formatted.kind === 'json' || undefined}>
            <StructuredList.Cell column="name"><code class="muted">{column.path}</code></StructuredList.Cell>
            <StructuredList.Cell column="value">
              {#if formatted.kind === 'json'}
                {@render jsonTree(formatted.data, `Column ${column.path}`)}
              {:else}
                <code class:muted={formatted.kind === 'absent'}
                  aria-label={formatted.kind === 'absent' ? `${column.path}: not present` : undefined}>{formatted.text}</code>
              {/if}
            </StructuredList.Cell>
          </StructuredList.Row>
        {/each}
      </StructuredList>
      <section data-layout="column" aria-labelledby="full-entry-heading">
        <h3 id="full-entry-heading">Full log entry</h3>
        <div class="entry" data-spark-layer="0">
          {#if fullEntry.kind === 'json'}
            {@render jsonTree(fullEntry.data, 'Full log entry')}
          {:else}
            <pre>{fullEntry.text}</pre>
          {/if}
        </div>
      </section>
    {:else}
      <p role="status">{error ?? 'Loading row…'}</p>
    {/if}
  </ScrollArea>
</div>

<style>
  .details {
    container-type: inline-size;
    overflow-wrap: anywhere;
    line-height: var(--line-height-caption);
  }
  header { padding-block-start: var(--space-layout-major); }
  header > div { column-gap: var(--space-panel-inset); }
  header span { font-variant-numeric: tabular-nums; }
  .details :global(.detail-scroll) { border: 0; }
  .details :global(.detail-content) {
    --font-size-control: calc(var(--font-size-caption) - 0.0625rem);
    gap: var(--space-section-gap);
    padding: 0 var(--space-layout-major) var(--space-layout-major);
  }
  .details :global(.spark-structured-list-row) {
    border: 0;
    padding-block: var(--space-content-gap);
    row-gap: 0;
    align-items: start;
  }
  .details :global(.spark-structured-list-cell) { padding: 0; }
  @container spark-structured-list (min-width: 17rem) {
    .details :global([data-structured-list="layout"]) {
      grid-template-columns: var(--s-structured-list--columns);
      column-gap: var(--space-layout-major);
    }
    .details :global(.spark-structured-list-row) { padding-block: calc(var(--space-unit) / 2); }
    .details :global(.spark-structured-list-cell) { grid-column: var(--s-structured-list--position); }
    .details :global([data-json] > .spark-structured-list-cell) { grid-column: 1 / -1; }
  }
  .entry { padding: var(--space-content-gap); }
  code, pre {
    font-size: var(--font-size-control);
    line-height: var(--line-height-caption);
  }
  .details :global([data-scope="json-tree-view"][data-part="root"]) {
    --size-row-min: var(--line-height-body);
    --size-icon: 0.75rem;
    --space-content-gap: calc(var(--space-unit) / 2);
    --space-tree-indent: calc(var(--size-icon) + var(--space-content-gap));
    --space-row-inline: var(--space-content-gap);
  }
  code, pre, .details :global([data-scope="json-tree-view"][data-part="item-text"]) {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    text-wrap: pretty;
  }
  @container (width < 12rem) {
    header { padding-inline: var(--space-content-gap); }
    header span { margin-inline-start: 0; }
    .details :global(.detail-content) { padding-inline: var(--space-content-gap) var(--space-panel-inset); }
    .entry { padding-inline: 0; }
    .details :global([data-scope="json-tree-view"]:is([data-part="item"], [data-part="branch-control"])) {
      padding-inline-start: min(var(--indent), 28%);
    }
  }
</style>
