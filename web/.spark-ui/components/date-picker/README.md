# DatePicker

Select a date or date range from a calendar. Keep the selection mode and number of displayed inputs consistent.

```svelte
<script lang="ts">
  import { DatePicker } from '$lib/components/ui/date-picker'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Appointment{/snippet}
  <DatePicker />
</Field>
```

The assembled picker shows a single-date input and day calendar.

Registry item: `date-picker-svelte`. See `guide installation` if missing.
