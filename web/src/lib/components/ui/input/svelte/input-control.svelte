<script module lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  export type InputControlProps = HTMLAttributes<HTMLDivElement> & { ref?: HTMLDivElement | null }
</script>

<!--
  Visual box around a native input, textarea or select and its icons. It draws the border, hover,
  invalid, disabled and :focus-within ring. Clicking the box or an icon focuses the native control.
  Around a textarea, put icons and extra items in InputSlot.
-->
<script lang="ts">
  import { cn } from '../../_spark/utils/spark-utils.ts'

  let { class: className, ref = $bindable(null), onmousedown, children, ...props }: InputControlProps = $props()

  // Icons ignore pointer events, so clicks on them and on the padding land on the box, or on the
  // slot around them.
  function focusControl(event: MouseEvent & { currentTarget: EventTarget & HTMLDivElement }) {
    onmousedown?.(event)
    const box = event.currentTarget
    const target = event.target as Element
    if (event.defaultPrevented || (target !== box && !target.matches('.spark-input-slot'))) return
    // The box's own control comes first: a slot may hold another input or select.
    const control =
      box.querySelector<HTMLElement>(':scope > :is(input, textarea, select)') ??
      box.querySelector<HTMLElement>('input, textarea, select')
    if (!control || control.matches(':disabled')) return
    event.preventDefault()
    control.focus()
  }
</script>

<div
  data-scope="input"
  data-part="control"
  {...props}
  bind:this={ref}
  class={cn('spark-input-control', className)}
  onmousedown={focusControl}
>
  {@render children?.()}
</div>
