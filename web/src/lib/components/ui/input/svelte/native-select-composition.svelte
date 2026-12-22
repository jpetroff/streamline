<!-- Editable composition. See the public component index for its documented prop API and usage. -->
<script lang="ts">
  import type { NativeSelectProps } from '../index.ts'
  import { Field } from '../../field/svelte/ark/index.ts'
  import InputControl from './input-control.svelte'

  let {
    startIcon,
    endIcon,
    endSlot,
    parts = {},
    ref = $bindable(null),
    value = $bindable(),
    children,
    ...props
  }: NativeSelectProps = $props()
</script>

<InputControl {...parts.control}>
  {#if startIcon}<span data-slot="icon" aria-hidden="true">{@render startIcon()}</span>{/if}
  <Field.Select {...props} bind:ref bind:value>{@render children?.()}</Field.Select>
  {#if endIcon}<span data-slot="icon" aria-hidden="true">{@render endIcon()}</span>{/if}
  {@render endSlot?.()}
</InputControl>
