<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { Dialog } from '$lib/components/ui/dialog';
  import { Field } from '$lib/components/ui/field';
  import { Fieldset } from '$lib/components/ui/fieldset';
  import { Input, NativeSelect, Textarea } from '$lib/components/ui/input';
  import { Portal } from '$lib/components/ui/portal';
  import { registerCommand, registerOverlay } from '$lib/keyboard-context';
  import { untrack, tick, type Snippet } from 'svelte';
  import { cloneFilters, FILTER_OPERATORS, filtersEqual, isNumericOperator, isRegexOperator, parseFilterJSON, validateFilters, visibleFilterErrors, type FilterRejection } from '$lib/filters';
  import type { APIErrorBody, FilterError, FilterSpec } from '$lib/transport/types';

  let { applied = [], pending = false, disabled = false, helper, onApply }: {
    applied?: FilterSpec[]; pending?: boolean; disabled?: boolean; helper: Snippet;
    onApply: (filters: FilterSpec[]) => Promise<APIErrorBody | undefined>;
  } = $props();
  type DraftRow = { id: number; field: string; op: FilterSpec['op']; value: string };
  let nextID = 0;
  function rowsFrom(filters: FilterSpec[]): DraftRow[] { return filters.map(filter => ({ ...filter, id: nextID++, value: String(filter.value) })); }
  let rows = $state<DraftRow[]>(untrack(() => rowsFrom(applied)));
  let rejection = $state<FilterRejection>();
  let requesting = $state(false);
  let importOpen = $state(false);
  let importText = $state('');
  let importErrors = $state<FilterError[]>([]);
  let copyStatus = $state('');
  let submission = 0;
  const draft = $derived(rows.map(({ field, op, value }) => ({ field, op, value: isNumericOperator(op) ? (value.trim() === '' ? NaN : Number(value)) : value })) as FilterSpec[]);
  const errors = $derived([...validateFilters(draft), ...visibleFilterErrors(draft, rejection)]);
  const valid = $derived(errors.length === 0);
  const canApply = $derived(valid && !disabled && !requesting && !filtersEqual(draft, applied));

  let scope: HTMLElement;
  let importScope = $state<HTMLElement | null>(null);
  let addButton = $state<HTMLButtonElement | null>(null);
  const keyboard = registerCommand({ id: 'filters.add', label: 'Add filter', bindings: ['Mod+Alt+F'], allowInInput: true, changesFocus: true,
    when: () => !disabled, handler: async () => { await keyboard.execute('columns.show'); await addRow(); } });
  registerCommand({ id: 'filters.apply', label: 'Apply filters', bindings: ['Mod+Enter'], scope: () => scope, allowInInput: true, handler: apply });
  registerCommand({ id: 'filters.import', label: 'Import filters', bindings: ['Mod+Enter'], scope: () => importScope ?? undefined, allowInInput: true, handler: importFilters });
  registerOverlay({ open: () => importOpen, modal: true, contains: target => !!importScope?.contains(target as Node), close: () => { importOpen = false; } });

  async function focusField(id?: number) {
    await tick();
    const field = id === undefined ? addButton : scope.querySelector<HTMLInputElement>(`[data-filter-id="${id}"]`);
    field?.focus();
    field?.scrollIntoView({ block: 'nearest' });
  }
  async function addRow() {
    const id = nextID++;
    rows = [...rows, { id, field: '', op: 'eq', value: '' }];
    clearFeedback();
    await focusField(id);
  }

  $effect(() => {
    const previous = rejection;
    if (!previous) return;
    const remaining = visibleFilterErrors(draft, previous);
    if (remaining.length !== previous.errors.length) rejection = { ...previous, errors: remaining };
  });

  function clearFeedback() { copyStatus = ''; }
  function removeRow(id: number) {
    const index = rows.findIndex(row => row.id === id);
    rows = rows.filter(row => row.id !== id);
    rejection = undefined;
    clearFeedback();
    void focusField(rows[index]?.id ?? rows[index - 1]?.id);
  }
  function importFilters() {
    const result = parseFilterJSON(importText);
    importErrors = result.errors;
    if (!result.filters) return;
    rows = rowsFrom(result.filters);
    rejection = undefined;
    clearFeedback();
    importOpen = false;
  }
  async function copyJSON() {
    if (!valid) return;
    try { await navigator.clipboard.writeText(JSON.stringify(draft, null, 2)); copyStatus = 'JSON copied.'; }
    catch { copyStatus = 'Could not copy JSON. Check clipboard access and try again.'; }
  }
  async function apply() {
    if (!canApply) return;
    const confirmed = cloneFilters(draft);
    const confirmedIDs = rows.map(row => row.id);
    const currentSubmission = ++submission;
    requesting = true;
    rejection = undefined;
    try {
      const error = await onApply(confirmed);
      if (currentSubmission === submission && error?.filterErrors) {
        // Keep diagnostics attached to the submitted row even if other rows were edited or removed.
        const currentErrors = error.filterErrors.flatMap(issue => {
          const index = rows.findIndex(row => row.id === confirmedIDs[issue.index - 1]);
          return index >= 0 && filtersEqual([draft[index]], [confirmed[issue.index - 1]])
            ? [{ ...issue, index: index + 1 }] : [];
        });
        rejection = { filters: cloneFilters(draft), errors: currentErrors };
      }
    } finally { if (currentSubmission === submission) requesting = false; }
  }
</script>

<section bind:this={scope} data-layout="column" class="filters" aria-label="Filters">
  <div data-layout="row"><h2>Filters</h2>{@render helper()}</div>
  <p class="muted">All conditions must match, in order. Paths use original JSON fields. Text ignores case.</p>
  {#if rows.length === 0}<p class="muted">No filters. Add a condition or import JSON.</p>{/if}
  {#each rows as row, index (row.id)}
    {@const rowErrors = errors.filter(error => error.index === index + 1)}
    <Fieldset parts={{ root: { 'aria-describedby': `filter-errors-${row.id}`, invalid: !!rowErrors.length } }}>
      {#snippet legend()}Filter {index + 1}{/snippet}
      <Input data-filter-id={row.id} aria-label={`Field for filter ${index + 1}`} bind:value={row.field} oninput={clearFeedback}
        placeholder="request.host" spellcheck={false} aria-invalid={rowErrors.some(error => error.property === 'field')} />
      <NativeSelect aria-label={`Operator for filter ${index + 1}`} bind:value={row.op} onchange={clearFeedback}>
        {#each FILTER_OPERATORS as operator}<option value={operator.value}>{operator.label}</option>{/each}
      </NativeSelect>
      {#if isNumericOperator(row.op)}
        <Input aria-label={`Value for filter ${index + 1}`} type="text" inputmode="decimal" bind:value={row.value}
          oninput={clearFeedback} placeholder="100" aria-invalid={rowErrors.some(error => error.property === 'value')} />
      {:else}
        <Textarea aria-label={`Value for filter ${index + 1}`} rows={2} bind:value={row.value} oninput={clearFeedback}
          placeholder={isRegexOperator(row.op) ? '^error|timeout$' : 'Text value'} spellcheck={false}
          aria-invalid={rowErrors.some(error => error.property === 'value')} />
      {/if}
      <div id={`filter-errors-${row.id}`} class="error" aria-live="polite">{#each rowErrors as error}<p>{error.message}</p>{/each}</div>
      <Button variant="ghost" onclick={() => removeRow(row.id)} aria-label={`Remove filter ${index + 1}`}>Remove</Button>
    </Fieldset>
  {/each}
  <div data-layout="row wrap">
    <Button variant="ghost" disabled={rows.length === 0} onclick={() => { rows = []; rejection = undefined; clearFeedback(); }}>Clear all</Button>
    <Dialog.Root bind:open={importOpen} lazyMount unmountOnExit onOpenChange={({ open }) => { if (open) { importText = ''; importErrors = []; } }}>
      <Dialog.Trigger>
        {#snippet asChild(props)}<Button {...props()} variant="outline">Import JSON</Button>{/snippet}
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content bind:ref={importScope} class="filter-import">
            <header data-layout="modal-header row"><Dialog.Title>Import filters</Dialog.Title></header>
            <div data-layout="modal-content column">
              <Dialog.Description>Paste an array of field, op, and value objects. Import replaces your draft. Apply updates the results.</Dialog.Description>
              <Field parts={{ root: { invalid: importErrors.length > 0 } }}>
                {#snippet label()}Filter JSON{/snippet}
                <Textarea rows={12} bind:value={importText} oninput={() => { importErrors = []; }} spellcheck={false}
                  placeholder={'[\n  { "field": "level", "op": "eq", "value": "error" }\n]'} />
                {#snippet errorText()}
                  {#each importErrors as error}<span role="alert">{error.index ? `Filter ${error.index}${error.property ? ` (${error.property})` : ''}: ` : ''}{error.message}</span>{/each}
                {/snippet}
              </Field>
            </div>
            <footer data-layout="modal-footer row">
              <Dialog.CloseTrigger>
                {#snippet asChild(props)}<Button {...props()} variant="outline" data-layout="push">Cancel</Button>{/snippet}
              </Dialog.CloseTrigger>
              <Button onclick={importFilters}>Import</Button>
            </footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
    <Button variant="outline" disabled={!valid} onclick={() => void copyJSON()}>Copy JSON</Button>
  </div>
  <p class="muted" role="status">{copyStatus}</p>
  <div data-layout="row between">
    <p class="muted" role="status">{disabled ? 'Filters apply to structured log entries.' : filtersEqual(draft, applied) ? `${applied.length} active` : 'Unapplied changes'}</p>
    <Button aria-keyshortcuts={keyboard.aria('Mod+Enter')} title={keyboard.label('Mod+Enter')} disabled={!canApply} onclick={() => void apply()}>{requesting || pending ? 'Applying…' : 'Apply'}</Button>
  </div>
  <div data-layout="row">
    <Button.Root variant="outline" bind:ref={addButton} disabled={disabled} onclick={() => void addRow()}
      aria-keyshortcuts={keyboard.aria('Mod+Alt+F')} title={keyboard.label('Mod+Alt+F')}>Add filter</Button.Root>
  </div>
</section>

<style>
  .filters { border-top: var(--size-border) solid var(--color-border-divider); padding-top: var(--space-layout-major); }
  :global(.filter-import) { inline-size: min(36rem, 100%); }
</style>
