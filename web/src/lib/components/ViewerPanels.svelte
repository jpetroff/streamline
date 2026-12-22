<script lang="ts">
  import type { Snippet } from 'svelte';
  import { Splitter } from '$lib/components/ui/splitter';
  import { COLUMNS_PANEL, ROW_DETAILS_PANEL, clampPanelWidth, keyboardPanelWidth, panelWidthLimits, type SidePanelDefinition } from '$lib/side-panels';

  let { columnsOpen, previewOpen, sidebar, details, children }: {
    columnsOpen: boolean; previewOpen: boolean; sidebar: Snippet; details: Snippet; children: Snippet;
  } = $props();

  // Spark accepts percentages. Remember the user's pixel preferences across temporary viewport clamps.
  let viewport = $state(window.innerWidth);
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const preferred = $state<Partial<Record<'left' | 'right', number>>>({});
  const limits = $derived(panelWidthLimits(viewport));
  function width(panel: SidePanelDefinition) {
    return clampPanelWidth(preferred[panel.side] ?? panel.defaultWidth(viewport, rem), viewport);
  }
  function percent(px: number) { return viewport ? px / viewport * 100 : 0; }
  function constraints(panel: SidePanelDefinition, open: boolean) {
    return { id: panel.id, minSize: open ? percent(limits.minimum) : 0, maxSize: open ? percent(limits.maximum) : 0 };
  }
  const left = $derived(columnsOpen ? percent(width(COLUMNS_PANEL)) : 0);
  const right = $derived(previewOpen ? percent(width(ROW_DETAILS_PANEL)) : 0);
  const sizes = $derived([left, 100 - left - right, right]);
  function resizePanels(size: number[]) {
    if (columnsOpen && size[0] !== left) preferred.left = viewport * size[0] / 100;
    if (previewOpen && size[2] !== right) preferred.right = viewport * size[2] / 100;
  }
  const panels = $derived([constraints(COLUMNS_PANEL, columnsOpen), { id: 'output' }, constraints(ROW_DETAILS_PANEL, previewOpen)]);

  // Home and End refer to the side panel on either side of the viewer.
  function resizeKey(event: KeyboardEvent, panel: SidePanelDefinition) {
    const next = keyboardPanelWidth(panel.side, width(panel), event.key, viewport);
    if (next === undefined) return;
    event.preventDefault();
    preferred[panel.side] = next;
  }
</script>

<svelte:window bind:innerWidth={viewport} />

<Splitter.Root class="viewer-panels" data-layout="grow" {panels} ids={{ panel: id => String(id) }}
  bind:size={() => sizes, resizePanels}>
  <!-- Use the exact pixel widths here because the splitter rounds its flex ratios. -->
  <Splitter.Panel id={COLUMNS_PANEL.id} role="complementary" aria-label={COLUMNS_PANEL.label}
    style={`flex: 0 0 ${width(COLUMNS_PANEL)}px`} data-spark-layer="1" hidden={!columnsOpen} inert={!columnsOpen}>
    {@render sidebar()}
  </Splitter.Panel>
  <Splitter.ResizeTrigger id="columns-panel:output" hidden={!columnsOpen} disabled={!columnsOpen}
    aria-label="Resize columns and filters" onkeydowncapture={event => resizeKey(event, COLUMNS_PANEL)} />
  <Splitter.Panel id="output" style="flex: 1 1 0; min-width: 0">{@render children()}</Splitter.Panel>
  <Splitter.ResizeTrigger id="output:row-details-panel" hidden={!previewOpen} disabled={!previewOpen}
    aria-label="Resize row details" onkeydowncapture={event => resizeKey(event, ROW_DETAILS_PANEL)} />
  <Splitter.Panel id={ROW_DETAILS_PANEL.id} role="complementary" aria-label={ROW_DETAILS_PANEL.label}
    style={`flex: 0 0 ${width(ROW_DETAILS_PANEL)}px`} data-spark-layer="1" hidden={!previewOpen} inert={!previewOpen}>
    {@render details()}
  </Splitter.Panel>
</Splitter.Root>

<style>
  :global(.viewer-panels) { border: 0; min-height: 0; }
  :global(.viewer-panels > [data-part="panel"]) { padding: 0; overflow: hidden; min-height: 0; }
  /* Overlay the dividers so the three panel widths always sum to the viewport. */
  :global(.viewer-panels > [role="separator"]) { margin-inline-end: calc(-1 * var(--size-border)); z-index: 1; }
</style>
