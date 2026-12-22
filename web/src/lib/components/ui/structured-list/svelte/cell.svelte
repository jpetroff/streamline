<script lang="ts">
  import { cn } from '../../_spark/utils/spark-utils.ts'
  import { getColumns, type BlockProps } from './context.ts'
  import { resolveColumn } from '../common/columns.ts'

  let { column, children, class: className, ref = $bindable(null), ...props }: BlockProps & { column: string } = $props()
  const columns = getColumns()
  const field = $derived(resolveColumn(columns(), column))
</script>

<div data-tabular="cell" data-structured-list="cell" {...props} bind:this={ref}
  class={cn('spark-structured-list-cell', className)}
  style:--s-structured-list--position={field.position}>
  <span data-structured-list="label" data-hide-stacked={field.hideStackedLabel ? '' : undefined}
    class="spark-visually-hidden">{field.label}</span>
  {@render children?.()}
</div>
