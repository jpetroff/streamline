<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { Dialog } from '$lib/components/ui/dialog';
  import { Field } from '$lib/components/ui/field';
  import { Input, Textarea } from '$lib/components/ui/input';
  import { Portal } from '$lib/components/ui/portal';
  import { ScrollArea } from '$lib/components/ui/scroll-area';
  import { Select } from '$lib/components/ui/select';
  import Copy from '@tabler/icons-svelte-runes/icons/copy';
  import FileImport from '@tabler/icons-svelte-runes/icons/file-import';
  import FilterX from '@tabler/icons-svelte-runes/icons/filter-x';
  import Help from '@tabler/icons-svelte-runes/icons/help';
  import Plus from '@tabler/icons-svelte-runes/icons/plus';
  import X from '@tabler/icons-svelte-runes/icons/x';
  import { registerCommand, registerOverlay } from '$lib/keyboard-context';
  import { untrack, tick, type Snippet } from 'svelte';
  import { cloneFilters, FILTER_OPERATORS, filtersEqual, isNumericOperator, isRegexOperator, parseFilterJSON, validateFilters, visibleFilterErrors, type FilterRejection } from '$lib/filters';
  import type { APIErrorBody, FilterError, FilterSpec } from '$lib/transport/types';

  let { applied = [], pending = false, disabled = false, helper, onApply }: {
    applied?: FilterSpec[]; pending?: boolean; disabled?: boolean; helper: Snippet;
    onApply: (filters: FilterSpec[]) => Promise<APIErrorBody | undefined>;
  } = $props();
  type DraftRow = { id: number; field: string; op: FilterSpec['op']; value: string; pristine?: boolean };
  const operators = [...FILTER_OPERATORS];
  let nextID = 0;
  function rowsFrom(filters: FilterSpec[]): DraftRow[] { return filters.map(filter => ({ ...filter, id: nextID++, value: String(filter.value) })); }
  let rows = $state<DraftRow[]>(untrack(() => rowsFrom(applied)));
  let rejection = $state<FilterRejection>();
  let requesting = $state(false);
  let openOperator = $state<number>();
  let importOpen = $state(false);
  let importHelp = $state(false);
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
  registerOverlay({ open: () => openOperator !== undefined, modal: false, contains: () => false, close: () => { openOperator = undefined; } });

  async function focusField(id?: number) {
    await tick();
    const field = id === undefined ? addButton : scope.querySelector<HTMLInputElement>(`[data-filter-id="${id}"]`);
    field?.focus();
    (field?.closest('.condition') ?? field)?.scrollIntoView({ block: 'nearest' });
  }
  async function addRow() {
    const id = nextID++;
    rows = [...rows, { id, field: '', op: 'eq', value: '', pristine: true }];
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

<section bind:this={scope} data-layout="column grow" aria-label="Filters">
  <div data-layout="row wrap">
    <h2>Filters</h2>
    {@render helper()}
    {#if applied.length}<span class="muted">{applied.length} active</span>{/if}
    <Button data-layout="push" aria-keyshortcuts={keyboard.aria('Mod+Enter')} title={keyboard.label('Mod+Enter')}
      disabled={!canApply} onclick={() => void apply()}>{requesting || pending ? 'Applying…' : 'Apply'}</Button>
  </div>
  <ScrollArea parts={{
    root: { 'data-layout': 'grow', class: 'filter-scroll' },
    viewport: { role: 'region', 'aria-label': 'Filter conditions' },
    content: { 'data-layout': 'column', class: 'filter-rows', style: 'min-width: 0' },
  }}>
    {#each rows as row, index (row.id)}
      {@const rowErrors = errors.filter(error => error.index === index + 1 && !(row.pristine && error.property === 'field'))}
      <div role="group" aria-label={`Filter ${index + 1}`} aria-describedby={`filter-errors-${row.id}`}
        class="condition" data-spark-layer="2">
        <Input data-filter-id={row.id} aria-label={`Field for filter ${index + 1}`} bind:value={row.field}
          oninput={() => { row.pristine = false; clearFeedback(); }} onblur={() => { row.pristine = false; }}
          placeholder="request.host" spellcheck={false} aria-invalid={rowErrors.some(error => error.property === 'field')} />
        <Select items={operators} value={row.op}
          onchange={event => { row.op = event.currentTarget.value as FilterSpec['op']; clearFeedback(); }}
          parts={{
            root: {
              lazyMount: true, unmountOnExit: true, positioning: { strategy: 'fixed', gutter: 4 },
              open: openOperator === row.id,
              onOpenChange: ({ open }) => { openOperator = open ? row.id : undefined; },
            },
            control: { style: 'min-inline-size: 0' },
            trigger: { 'aria-label': `Operator for filter ${index + 1}`, title: operators.find(operator => operator.value === row.op)?.label },
            content: { class: 'operator-menu', 'aria-label': 'Filter operators' },
            list: { class: 'operator-list' },
          }} />
        {#if isNumericOperator(row.op)}
          <Input aria-label={`Value for filter ${index + 1}`} type="text" inputmode="decimal" bind:value={row.value}
            oninput={clearFeedback} placeholder="100" aria-invalid={rowErrors.some(error => error.property === 'value')} />
        {:else}
          <Textarea aria-label={`Value for filter ${index + 1}`} rows={1} bind:value={row.value} oninput={clearFeedback}
            placeholder={isRegexOperator(row.op) ? '^error|timeout$' : 'Text value'} spellcheck={false}
            aria-invalid={rowErrors.some(error => error.property === 'value')} />
        {/if}
        <Button variant="ghost" onclick={() => removeRow(row.id)} aria-label={`Remove filter ${index + 1}`} title="Remove filter">
          {#snippet icon()}<X />{/snippet}
        </Button>
        <div id={`filter-errors-${row.id}`} class="error" aria-live="polite">{#each rowErrors as error}<p>{error.message}</p>{/each}</div>
      </div>
    {/each}
  </ScrollArea>
  <footer data-layout="row wrap between">
    <Button.Root variant="ghost" bind:ref={addButton} disabled={disabled} onclick={() => void addRow()}
      aria-keyshortcuts={keyboard.aria('Mod+Alt+F')} title={keyboard.label('Mod+Alt+F')}>
      <Button.Icon class="add-icon"><Plus /></Button.Icon>
      <Button.Label>Add filter</Button.Label>
    </Button.Root>
    <div data-layout="row wrap" class="tools">
      <Dialog.Root bind:open={importOpen} lazyMount unmountOnExit
        initialFocusEl={() => importScope?.querySelector('textarea') ?? null}
        onOpenChange={({ open }) => { if (open) { importText = ''; importErrors = []; importHelp = false; } }}>
        <Dialog.Trigger>
          {#snippet asChild(props)}
            <Button {...props()} variant="ghost" aria-label="Import JSON" title="Import JSON">
              {#snippet icon()}<FileImport />{/snippet}
            </Button>
          {/snippet}
        </Dialog.Trigger>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content bind:ref={importScope} class="filter-import">
              <header data-layout="modal-header row">
                <Dialog.Title>Import filters</Dialog.Title>
                <Button variant="ghost" aria-label="Import help" title="Import help" aria-expanded={importHelp}
                  aria-controls="import-help" onclick={() => { importHelp = !importHelp; }}>
                  {#snippet icon()}<Help />{/snippet}
                </Button>
              </header>
              <div data-layout="modal-content column">
                <p id="import-help" hidden={!importHelp}>Paste an array of field, op, and value objects. Import replaces your draft. Apply updates the results.</p>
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
      <Button variant="ghost" disabled={!valid} onclick={() => void copyJSON()} aria-label="Copy JSON" title="Copy JSON">
        {#snippet icon()}<Copy />{/snippet}
      </Button>
      <Button variant="ghost" disabled={rows.length === 0} aria-label="Clear all" title="Clear all filters"
        onclick={() => { rows = []; rejection = undefined; clearFeedback(); }}>
        {#snippet icon()}<FilterX />{/snippet}
      </Button>
    </div>
    <p class="muted" role="status">{copyStatus}</p>
  </footer>
</section>

<style>
  :global(.filter-scroll) { border: 0; }
  :global(.filter-rows) { padding: 0; }
  :global(.filter-rows[data-overflow-y]) { padding-inline-end: var(--space-panel-inset); }
  :global(.operator-menu) { inline-size: min(25rem, 95vw); }
  :global(.operator-list) {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  }
  .condition {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--space-content-gap);
    padding: var(--space-stack-gap);
  }
  .condition > :global(.spark-button) { grid-area: 1 / 2; }
  .condition > :global([data-scope="select"]), .condition > :global(.spark-input-control:not(:first-child)), .error { grid-column: 1 / -1; }
  .condition :global(textarea) { field-sizing: content; max-block-size: 8lh; }
  .error { overflow-wrap: anywhere; }
  footer p { flex-basis: 100%; }
  .error:empty, [role="status"]:empty { display: none; }
  :global(.filter-import) { inline-size: min(36rem, 100%); }
  @container (width < 7rem) {
    .condition { padding: var(--space-content-gap); }
    .tools { gap: 0; }
    section :global(.add-icon) { display: none; }
  }
</style>
