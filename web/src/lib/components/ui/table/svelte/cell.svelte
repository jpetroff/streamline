<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'
  import { cn } from '../../_spark/utils/spark-utils.ts'

  type Props = SvelteHTMLElements['td'] & { ref?: HTMLTableCellElement | null }
  let { children, class: className, ref = $bindable(null), ...props }: Props = $props()
</script>

<td data-table="cell" data-tabular="cell" {...props} bind:this={ref} class={cn('spark-table-cell', className)}>
  {@render children?.()}
</td>
