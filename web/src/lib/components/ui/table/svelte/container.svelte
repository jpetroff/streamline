<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'
  import { cn } from '../../_spark/utils/spark-utils.ts'

  type Props = SvelteHTMLElements['div'] & { ref?: HTMLDivElement | null }
  let { children, class: className, ref = $bindable(null), ...props }: Props = $props()
</script>

<div data-table="container" {...props} bind:this={ref} class={cn('spark-table-container', className)}>
  {@render children?.()}
</div>
