# NumberInput / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { NumberInput } from '$lib/components/ui/number-input'
  import { Field } from '$lib/components/ui/field'
</script>

<Field.Root>
  <Field.Label>Guests</Field.Label>
  <NumberInput.Root defaultValue="2" min={1} max={10}>
    <!-- Steppers grouped after the input instead of around it. -->
    <NumberInput.Control>
      <NumberInput.Input />
      <NumberInput.DecrementTrigger aria-label="Remove a guest">
        {#snippet asChild(props)}
          <Button variant="secondary" {...props()}>{#snippet icon()}−{/snippet}</Button>
        {/snippet}
      </NumberInput.DecrementTrigger>
      <NumberInput.IncrementTrigger aria-label="Add a guest">
        {#snippet asChild(props)}
          <Button variant="secondary" {...props()}>{#snippet icon()}+{/snippet}</Button>
        {/snippet}
      </NumberInput.IncrementTrigger>
    </NumberInput.Control>
    <small>Up to 10 guests per booking.</small>
  </NumberInput.Root>
</Field.Root>
```
