<script lang="ts">
  import { cn } from '../../_spark/utils/spark-utils.ts'
  import type { BlockProps } from './context.ts'

  let { children, class: className, ref = $bindable(null), ...props }: BlockProps = $props()
</script>

<div data-tabular="heading" data-structured-list="header-cell" {...props} bind:this={ref}
  class={cn('spark-structured-list-header-cell', className)}>
  {@render children?.()}
</div>
