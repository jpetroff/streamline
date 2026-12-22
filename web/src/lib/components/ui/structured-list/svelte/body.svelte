<script lang="ts">
  import { cn } from '../../_spark/utils/spark-utils.ts'
  import type { BlockProps } from './context.ts'

  let { children, class: className, ref = $bindable(null), ...props }: BlockProps = $props()
</script>

<div data-structured-list="body" {...props} bind:this={ref}
  class={cn('spark-structured-list-body', className)}>
  {@render children?.()}
</div>
