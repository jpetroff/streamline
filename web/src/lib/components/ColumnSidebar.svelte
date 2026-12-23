<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { Textarea } from '$lib/components/ui/input';
  import FilterEditor from './FilterEditor.svelte';
  import SampleLogPanel from './SampleLogPanel.svelte';
  import { registerCommand } from '$lib/keyboard-context';
  import { untrack, tick } from 'svelte';
  import { findSampleFields, parseColumnDraft } from '$lib/columns';
  import type { APIErrorBody, FilterSpec, JSONValue } from '$lib/transport/types';
  import type { ViewerState } from '$lib/transport/viewer-state';

  let {
    viewer,
    initialFilter,
    appliedColumns,
    onApply,
    onApplyFilters,
  }: {
    viewer: ViewerState;
    initialFilter?: FilterSpec[];
    appliedColumns: readonly string[];
    onApply: (columns: string[]) => void;
    onApplyFilters: (filters: FilterSpec[]) => Promise<APIErrorBody | undefined>;
  } = $props();

  let columnScope: HTMLDivElement;
  let textarea = $state<HTMLTextAreaElement | null>(null);
  const keyboard = registerCommand({ id: 'columns.focus', label: 'Focus columns', bindings: ['Mod+B'], allowInInput: true, changesFocus: true,
    handler: async () => { await keyboard.execute('columns.show'); await tick(); textarea?.focus(); textarea?.scrollIntoView({ block: 'nearest' }); } });
  registerCommand({ id: 'columns.apply', label: 'Apply columns', bindings: ['Mod+Enter'], scope: () => columnScope, allowInInput: true, handler: applyColumns });

  let draft = $state(untrack(() => appliedColumns.join('\n')));
  let gutterElement = $state<HTMLDivElement>();
  let activeHelp = $state<'columns' | 'filters'>();
  let sampleGeneration = $state('');
  let sampleFields = $state<Record<string, JSONValue>>();

  let draftColumns = $derived(parseColumnDraft(draft));
  let lineCount = $derived(Math.max(1, draft.split('\n').length));
  let unchanged = $derived(columnsEqual(draftColumns, appliedColumns));
  let canApply = $derived(draftColumns.length > 0 && !unchanged);

  // Pin the first structured row observed for each input generation so the helper
  // does not change while the user scrolls through different virtual pages.
  $effect(() => {
    const generationId = viewer.session?.generationId ?? '';
    if (generationId !== sampleGeneration) {
      sampleGeneration = generationId;
      sampleFields = undefined;
    }
    if (sampleFields || generationId === '') return;
    sampleFields = findSampleFields(viewer.displayed?.pages ?? [], generationId);
  });

  function syncLineNumbers(event: Event) {
    if (gutterElement) gutterElement.scrollTop = (event.currentTarget as HTMLTextAreaElement).scrollTop;
  }

  function applyColumns() {
    if (canApply) onApply([...draftColumns]);
  }

  function columnsEqual(left: readonly string[], right: readonly string[]) {
    return left.length === right.length && left.every((column, index) => column === right[index]);
  }
</script>

<section data-layout="outer column" class="sidebar fill" aria-label="Column configuration">
  <div bind:this={columnScope} data-layout="column">
    <div data-layout="row wrap">
      <h2>Columns</h2>
      <SampleLogPanel bind:active={activeHelp} fields={sampleFields} {viewer} context="columns" />
      <Button data-layout="push" onclick={applyColumns} aria-keyshortcuts={keyboard.aria('Mod+Enter')}
        title={keyboard.label('Mod+Enter')} disabled={!canApply}>Apply</Button>
    </div>
    <Textarea id="column-paths" aria-label="Column paths" bind:ref={textarea} bind:value={draft}
      aria-keyshortcuts={keyboard.aria('Mod+B')} title={`Column paths (${keyboard.label('Mod+B')})`}
      onscroll={syncLineNumbers} wrap="off" spellcheck={false} rows={6}
      aria-invalid={draftColumns.length === 0} aria-describedby="columns-validation"
      parts={{ startSlot: { class: 'line-numbers' } }}>
      {#snippet startSlot()}
        <div bind:this={gutterElement} class="gutter" aria-hidden="true">
          {#each Array(lineCount) as _, index}<div>{index + 1}</div>{/each}
        </div>
      {/snippet}
    </Textarea>
    <p id="columns-validation" class="error" aria-live="polite">{draftColumns.length === 0 ? 'Enter at least one column.' : ''}</p>
  </div>

  <FilterEditor applied={viewer.displayed?.filter ?? initialFilter} pending={viewer.pending !== undefined} disabled={viewer.session?.inputKind !== 'records'} onApply={onApplyFilters}>
    {#snippet helper()}<SampleLogPanel bind:active={activeHelp} fields={sampleFields} {viewer} context="filters" />{/snippet}
  </FilterEditor>
</section>

<style>
  .sidebar { gap: var(--space-section-gap); container-type: inline-size; }
  .sidebar :global(#column-paths) { max-block-size: 24dvh; }
  /* .sidebar :global(.line-numbers) { border: 0; inline-size: 3ch; } */
  .gutter > div { width: auto; }
  #columns-validation:empty { display: none; }
  @media (max-width: 32rem) {
    .sidebar { padding-inline: var(--space-content-gap); }
  }
  @container (width < 8rem) {
    .sidebar :global(.line-numbers) { display: none; }
  }
</style>
