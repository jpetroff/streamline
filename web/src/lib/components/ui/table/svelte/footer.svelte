<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'
  import { cn } from '../../_spark/utils/spark-utils.ts'

  type Props = SvelteHTMLElements['tfoot'] & { ref?: HTMLTableSectionElement | null }
  let { children, class: className, ref = $bindable(null), ...props }: Props = $props()
</script>

<tfoot data-table="footer" {...props} bind:this={ref} class={cn('spark-table-footer', className)}>
  {@render children?.()}
</tfoot>
