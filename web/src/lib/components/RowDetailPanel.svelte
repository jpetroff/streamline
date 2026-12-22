<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { StructuredList } from '$lib/components/ui/structured-list';
  import X from '@tabler/icons-svelte-runes/icons/x';
  import { formatColumnValue, formatDetailColumnValue, resolveRowColumnValue, type ColumnConfig } from '$lib/columns';
  import type { LogRow } from '$lib/transport/types';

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

<div data-layout="frame" class="fill">
  <header data-layout="row wide between" class="bar">
    <div data-layout="grow">
      <h2>Row details</h2>
      <p class="truncate muted" title={row ? `Row ${row.id}` : undefined}>{row ? `Row ${row.id}` : 'Loading row…'}</p>
    </div>
    <Button variant="ghost" onclick={onClose} aria-label="Close row details" title="Close row details (Escape)">
      {#snippet icon()}<X />{/snippet}
    </Button>
  </header>
  <div data-layout="column grow outer" class="scroll">
    {#if row}
      <StructuredList aria-label="Column values" showHeader={false} columns={[
        { key: 'name', label: 'Column', hideStackedLabel: true },
        { key: 'value', label: 'Value', hideStackedLabel: true },
      ]}>
        {#each columns as column, index (`${index}:${column.path}`)}
          {@const value = resolveRowColumnValue(row, column.path)}
          {@const formatted = column.dateFormat === 'original'
            ? formatDetailColumnValue(value)
            : { text: formatColumnValue(value, column.dateFormat), kind: value === undefined ? 'absent' : 'scalar' }}
          <StructuredList.Row>
            <StructuredList.Cell column="name"><code class="muted">{column.path}</code></StructuredList.Cell>
            <StructuredList.Cell column="value">
              {#if formatted.kind === 'json'}
                <pre>{formatted.text}</pre>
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
        <pre data-layout="outer" data-spark-layer="0" class:plain={fullEntry.kind !== 'json'}>{fullEntry.text}</pre>
      </section>
    {:else}
      <p role="status">{error ?? 'Loading row…'}</p>
    {/if}
  </div>
</div>

<style>
  code, .plain { white-space: pre-wrap; overflow-wrap: anywhere; }
  pre { max-width: 100%; overflow: auto; }
  :global(.spark-structured-list-cell) pre { max-height: 20rem; }
</style>
