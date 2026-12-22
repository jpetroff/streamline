<script lang="ts">
  import { cn } from '../../_spark/utils/spark-utils.ts'
  import type { BlockProps } from './context.ts'

  let { children, class: className, ref = $bindable(null), ...props }: BlockProps = $props()
</script>

<div aria-hidden="true" data-tabular="header" data-structured-list="header" {...props} bind:this={ref}
  class={cn('spark-structured-list-header', className)}>
  {@render children?.()}
</div>
