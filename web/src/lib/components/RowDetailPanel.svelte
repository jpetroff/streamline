<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { JsonTreeView } from '$lib/components/ui/json-tree-view';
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
          {@const formatted = formatDetailColumnValue(value, column.dateFormat)}
          <StructuredList.Row>
            <StructuredList.Cell column="name"><code class="muted">{column.path}</code></StructuredList.Cell>
            <StructuredList.Cell column="value">
              {#if formatted.kind === 'json'}
                <div class="column-tree scroll">
                  {@render jsonTree(formatted.data, `Column ${column.path}`)}
                </div>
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
        {#if fullEntry.kind === 'json'}
          <div data-layout="outer" data-spark-layer="0">
            {@render jsonTree(fullEntry.data, 'Full log entry')}
          </div>
        {:else}
          <pre data-layout="outer" data-spark-layer="0">{fullEntry.text}</pre>
        {/if}
      </section>
    {:else}
      <p role="status">{error ?? 'Loading row…'}</p>
    {/if}
  </div>
</div>

<style>
  code, pre, .fill :global([data-scope="json-tree-view"][data-part="item-text"]) {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  pre { max-width: 100%; overflow: auto; }
  .column-tree { width: 100%; max-height: 20rem; }
</style>
