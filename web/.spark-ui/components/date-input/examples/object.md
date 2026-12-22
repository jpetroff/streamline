# DateInput / object

Use the assembled component.

```svelte
<script lang="ts">
  import { parseDate } from '@internationalized/date'
  import { DateInput } from '$lib/components/ui/date-input'
  import { Field } from '$lib/components/ui/field'
</script>

{#snippet label()}Check-in{/snippet}

<Field {label}>
  <DateInput
    parts={{
      root: {
        locale: 'de-DE',
        defaultValue: [parseDate('2026-07-01')],
        onValueChange: ({ valueAsString }) => console.log(valueAsString),
      },
      hiddenInput: { name: 'checkin' },
    }}
  />
</Field>
```
