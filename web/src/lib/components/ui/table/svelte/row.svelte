<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'
  import { cn } from '../../_spark/utils/spark-utils.ts'

  type Props = SvelteHTMLElements['tr'] & { ref?: HTMLTableRowElement | null }
  let { children, class: className, ref = $bindable(null), ...props }: Props = $props()
</script>

<tr data-table="row" data-tabular="row" {...props} bind:this={ref} class={cn('spark-table-row', className)}>
  {@render children?.()}
</tr>
