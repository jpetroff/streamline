# RadioGroup

Pick one option from a visible group. Share a field name and label each option.

```svelte
<script lang="ts">
  import { RadioGroup } from '$lib/components/ui/radio-group'
  import { Fieldset } from '$lib/components/ui/fieldset'
</script>

<Fieldset>
  {#snippet legend()}Plan{/snippet}
  <RadioGroup items={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} />
</Fieldset>
```

Each option includes a label, control and form input.

Registry item: `radio-group-svelte`. See `guide installation` if missing.
