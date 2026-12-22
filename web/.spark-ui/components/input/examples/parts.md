# Input / parts

Customize individual parts.

```svelte
<script lang="ts">
  import IconSearch from '@tabler/icons-svelte-runes/icons/search'
  import { Field } from '$lib/components/ui/field'
  import { Input } from '$lib/components/ui/input'
</script>

<Field.Root>
  <Field.Label>Search</Field.Label>
  <Input.Control>
    <span data-slot="icon" aria-hidden="true"><IconSearch /></span>
    <Input.Native type="search" placeholder="Search projects" />
    <kbd>⌘K</kbd>
  </Input.Control>
</Field.Root>
```
