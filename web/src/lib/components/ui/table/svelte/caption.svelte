<script lang="ts">
  import type { SvelteHTMLElements } from 'svelte/elements'
  import { cn } from '../../_spark/utils/spark-utils.ts'

  type Props = SvelteHTMLElements['caption'] & { ref?: HTMLTableCaptionElement | null }
  let { children, class: className, ref = $bindable(null), ...props }: Props = $props()
</script>

<caption data-table="caption" data-tabular="heading" {...props} bind:this={ref} class={cn('spark-table-caption', className)}>
  {@render children?.()}
</caption>
