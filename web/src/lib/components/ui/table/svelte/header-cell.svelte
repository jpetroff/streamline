<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'
  import { cn } from '../../_spark/utils/spark-utils.ts'

  type Props = SvelteHTMLElements['th'] & { ref?: HTMLTableCellElement | null }
  let { children, class: className, ref = $bindable(null), ...props }: Props = $props()
</script>

<th data-table="header-cell" data-tabular="heading" scope="col" {...props} bind:this={ref} class={cn('spark-table-header-cell', className)}>
  {@render children?.()}
</th>
