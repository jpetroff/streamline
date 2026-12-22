<script lang="ts">
  import { cn } from '../../_spark/utils/spark-utils.ts'
  import { setColumns, type BlockProps } from './context.ts'
  import { columnTemplate, type Columns } from '../common/columns.ts'

  let { columns, children, class: className, ref = $bindable(null), ...props }: BlockProps & { columns: Columns } = $props()
  setColumns(() => columns)
</script>

<div role="list" data-structured-list="root" {...props} bind:this={ref}
  class={cn('spark-structured-list', className)}>
  <div data-structured-list="layout" style:--s-structured-list--columns={columnTemplate(columns)}>
    {@render children?.()}
  </div>
</div>
