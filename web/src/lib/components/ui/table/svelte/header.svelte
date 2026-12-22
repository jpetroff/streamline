<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'
  import { cn } from '../../_spark/utils/spark-utils.ts'

  type Props = SvelteHTMLElements['thead'] & { ref?: HTMLTableSectionElement | null }
  let { children, class: className, ref = $bindable(null), ...props }: Props = $props()
</script>

<thead data-table="header" data-tabular="header" {...props} bind:this={ref} class={cn('spark-table-header', className)}>
  {@render children?.()}
</thead>
