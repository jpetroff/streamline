# DatePicker / slots

Supply custom content.

```svelte
<script lang="ts">
  import { DatePicker } from '$lib/components/ui/date-picker'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">🚚</span> Delivery date{/snippet}
  <DatePicker />
</Field>
```
