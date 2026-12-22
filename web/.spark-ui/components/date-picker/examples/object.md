# DatePicker / object

Use the assembled component.

```svelte
<script lang="ts">
  import { DatePicker, parseDate } from '$lib/components/ui/date-picker'
  import { Field } from '$lib/components/ui/field'
</script>

{#snippet label()}Appointment{/snippet}

<Field {label}>
  <DatePicker
    parts={{
      root: {
        min: parseDate('2026-01-05'),
        max: parseDate('2026-02-27'),
        defaultValue: [parseDate('2026-01-12')],
        isDateUnavailable: (date) => date.toDate('UTC').getUTCDay() % 6 === 0,
        onValueChange: ({ valueAsString }) => console.log(valueAsString),
      },
      input: { name: 'appointment' },
    }}
  />
</Field>
```
