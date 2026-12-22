<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { Input } from '$lib/components/ui/input';
  import { ToggleGroup } from '$lib/components/ui/toggle-group';
  import { registerCommand } from '$lib/keyboard-context';
  import { parseRowJump, type ActiveRow, type RowNavigator } from '$lib/row-navigation';
  import PanelLeft from '@tabler/icons-svelte-runes/icons/layout-sidebar';
  import { COLUMNS_PANEL } from '$lib/side-panels';

  let { rowLines = $bindable(1), columnsOpen = $bindable(true), showRowControls = true, total = 0n, activeRow, navigator }: {
    total?: bigint;
    activeRow?: ActiveRow;
    navigator?: RowNavigator;
    rowLines?: 1 | 2;
    columnsOpen?: boolean;
    showRowControls?: boolean;
  } = $props();
  let jumpInput = $state<HTMLInputElement | null>(null);
  let jumpScope = $state<HTMLDivElement>();
  let jump = $state('');
  let error = $state('');
  const keyboard = registerCommand({ id: 'rows.jump.focus', label: 'Jump to row', bindings: ['Ctrl+G'], allowInInput: true, changesFocus: true,
    when: () => showRowControls && total > 0n, handler: () => { jump = String((activeRow?.offset ?? 0n) + 1n); error = ''; jumpInput?.focus(); jumpInput?.select(); } });
  registerCommand({ id: 'rows.jump', label: 'Go to row', bindings: ['Enter'], scope: () => jumpScope, allowInInput: true,
    when: () => total > 0n, handler: go });
  async function go() {
    const offset = parseRowJump(jump, total);
    if (offset === undefined) { error = `Enter a whole row number from 1 to ${total}.`; jumpInput?.focus(); return; }
    error = '';
    await navigator?.navigate(offset, true);
  }
</script>

<section data-layout="wide row wrap" data-spark-layer="1" class="toolbar" aria-label="Table toolbar">
  <Button variant="ghost" aria-label="Toggle columns and filters" aria-expanded={columnsOpen}
    aria-controls={COLUMNS_PANEL.id} title={`${columnsOpen ? 'Hide' : 'Show'} columns and filters (${keyboard.label('Mod+B')} focuses columns)`}
    onclick={() => { columnsOpen = !columnsOpen; }}>
    {#snippet icon()}<PanelLeft />{/snippet}
  </Button>
  {#if showRowControls}
    <span class="muted">Rows</span>
    <ToggleGroup label="Row display" items={[{ value: '1', label: '1 line' }, { value: '2', label: '2 lines' }]}
      parts={{ root: { value: [String(rowLines)], deselectable: false, onValueChange: ({ value }) => { rowLines = value[0] === '2' ? 2 : 1; } } }} />
    <div bind:this={jumpScope} data-layout="row wrap push">
      <label for="jump-row">Jump to row</label>
      <Input bind:ref={jumpInput} id="jump-row" type="text" inputmode="numeric" bind:value={jump} disabled={total === 0n}
        oninput={() => { error = ''; }} aria-invalid={!!error} aria-describedby="jump-row-error" aria-keyshortcuts={keyboard.aria('Ctrl+G')}
        title={keyboard.label('Ctrl+G')} placeholder={activeRow ? String(activeRow.offset + 1n) : '—'}
        parts={{ control: { class: 'jump-input' } }} />
      <span class="muted">of {String(total)}</span>
      <Button variant="outline" disabled={total === 0n} onclick={() => void go()}>Go</Button>
    </div>
    <p id="jump-row-error" class="error" aria-live="polite">{error}</p>
  {/if}
</section>

<style>
  :global(.jump-input) { inline-size: 6rem; }
  #jump-row-error:not(:empty) { flex-basis: 100%; }
</style>
