<script lang="ts">
  import { cn } from '../../_spark/utils/spark-utils.ts'
  import type { BlockProps } from './context.ts'

  let { children, class: className, ref = $bindable(null), ...props }: BlockProps = $props()
</script>

<div role="listitem" data-tabular="row" data-structured-list="row" {...props} bind:this={ref}
  class={cn('spark-structured-list-row', className)}>
  {@render children?.()}
</div>
