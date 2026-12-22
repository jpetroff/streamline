<!-- Editable composition. See the public component index for its documented prop API and usage. -->
<script lang="ts">
  import IconX from '@tabler/icons-svelte-runes/icons/x'
  import type { InputProps } from '../index.ts'
  import { Field, useFieldContext } from '../../field/svelte/ark/index.ts'
  import { Button } from '../../button/index.ts'
  import InputControl from './input-control.svelte'

  let {
    startIcon,
    endIcon,
    endSlot,
    clearable = false,
    clearLabel = 'Clear',
    clearIcon,
    parts = {},
    ref = $bindable(null),
    value = $bindable(),
    ...props
  }: InputProps = $props()

  const field = useFieldContext()
  // Field.Input writes every edit back to value, so it also tracks uncontrolled typing.
  const filled = $derived(value != null && String(value) !== '')
  const blocked = $derived(
    props.disabled || props.readonly || field?.()?.disabled || field?.()?.readOnly,
  )

  function clear() {
    if (!(ref instanceof HTMLInputElement)) return
    // The native setter plus an input event looks like an ordinary edit to bindings and forms.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(ref, '')
    ref.dispatchEvent(new Event('input', { bubbles: true }))
    ref.focus()
  }
</script>

<InputControl data-clearable={clearable ? '' : undefined} {...parts.control}>
  {#if startIcon}<span data-slot="icon" aria-hidden="true">{@render startIcon()}</span>{/if}
  <Field.Input {...props} bind:ref bind:value />
  {#if endIcon}<span data-slot="icon" aria-hidden="true">{@render endIcon()}</span>{/if}
  {#if clearable && filled && !blocked}
    <Button.Root variant="inline" backdrop data-icon-only="" aria-label={clearLabel} title={clearLabel} onclick={clear}>
      <span data-slot="icon" aria-hidden="true">{#if clearIcon}{@render clearIcon()}{:else}<IconX />{/if}</span>
    </Button.Root>
  {/if}
  {@render endSlot?.()}
</InputControl>
