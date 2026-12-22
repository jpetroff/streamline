# ToggleGroup / object

Use the assembled component.

```svelte
<script lang="ts">
  import { ToggleGroup } from '$lib/components/ui/toggle-group'
</script>

<ToggleGroup
  label="Weekdays"
  items={['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => ({ value: day, label: day }))}
  parts={{
    root: { multiple: true, defaultValue: ['Mon', 'Wed'], onValueChange: ({ value }) => console.log(value) },
    item: { class: 'weekday' },
  }}
/>
```
