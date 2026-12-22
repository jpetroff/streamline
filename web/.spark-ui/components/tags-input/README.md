# TagsInput

Edit a set of tags. Label the field and make each removal action identifiable.

```svelte
<script lang="ts">
  import { TagsInput } from '$lib/components/ui/tags-input'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Topics{/snippet}
  <TagsInput placeholder="Add a topic" />
</Field>
```

The editor includes removable tags and an input.

Registry item: `tags-input-svelte`. See `guide installation` if missing.
