<!-- Editable composition. See the public component index for its documented prop API and usage. -->
<script lang="ts">
  import type { TextareaProps } from '../index.ts'
  import { Field } from '../../field/svelte/ark/index.ts'
  import InputControl from './input-control.svelte'
  import InputSlot from './input-slot.svelte'

  let {
    startIcon,
    endIcon,
    startSlot,
    endSlot,
    topSlot,
    bottomSlot,
    parts = {},
    ref = $bindable(null),
    value = $bindable(),
    ...props
  }: TextareaProps = $props()
</script>

<InputControl {...parts.control}>
  {#if topSlot}<InputSlot {...parts.topSlot} side="top">{@render topSlot()}</InputSlot>{/if}
  {#if startIcon || startSlot}
    <InputSlot {...parts.startSlot} side="start">
      {#if startIcon}<span data-slot="icon" aria-hidden="true">{@render startIcon()}</span>{/if}
      {@render startSlot?.()}
    </InputSlot>
  {/if}
  <Field.Textarea {...props} bind:ref bind:value />
  {#if endIcon || endSlot}
    <InputSlot {...parts.endSlot} side="end">
      {#if endIcon}<span data-slot="icon" aria-hidden="true">{@render endIcon()}</span>{/if}
      {@render endSlot?.()}
    </InputSlot>
  {/if}
  {#if bottomSlot}<InputSlot {...parts.bottomSlot} side="bottom">{@render bottomSlot()}</InputSlot>{/if}
</InputControl>
