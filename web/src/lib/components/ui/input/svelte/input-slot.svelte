<script module lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  export type InputSlotProps = HTMLAttributes<HTMLDivElement> & {
    /** Edge of the textarea the slot sits on. start and end follow the text direction. */
    side: 'start' | 'end' | 'top' | 'bottom'
    ref?: HTMLDivElement | null
  }
</script>

<!--
  Area beside a textarea inside its control box. start and end are columns level with the first
  line; top and bottom are rows across the whole box. Clicking its empty space focuses the textarea.
-->
<script lang="ts">
  import { cn } from '../../_spark/utils/spark-utils.ts'

  let { side, class: className, ref = $bindable(null), children, ...props }: InputSlotProps = $props()
</script>

<div
  data-scope="input"
  data-part="slot"
  {...props}
  bind:this={ref}
  data-side={side}
  class={cn('spark-input-slot', className)}
>
  {@render children?.()}
</div>
