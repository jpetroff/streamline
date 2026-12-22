# DateInput / slots

Supply custom content.

```svelte
<script lang="ts">
  import { DateInput } from '$lib/components/ui/date-input'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Start date <abbr title="required">*</abbr>{/snippet}
  <DateInput />
</Field>
```
