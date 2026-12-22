# TagsInput / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { TagsInput } from '$lib/components/ui/tags-input'
  import { Field } from '$lib/components/ui/field'
</script>

<Field.Root>
  <Field.Label>Topics</Field.Label>
  <TagsInput.Root defaultValue={['design', 'svelte']} max={5}>
    <TagsInput.Control>
      <TagsInput.Context>
        {#snippet render(tags)}
          {#each tags().value as tag, index (tag)}
            <TagsInput.Item {index} value={tag}>
              <TagsInput.ItemPreview>
                <span aria-hidden="true">#</span>
                <TagsInput.ItemText>{tag}</TagsInput.ItemText>
                <TagsInput.ItemDeleteTrigger aria-label={`Remove ${tag}`}>✕</TagsInput.ItemDeleteTrigger>
              </TagsInput.ItemPreview>
              <TagsInput.ItemInput />
            </TagsInput.Item>
          {/each}
        {/snippet}
      </TagsInput.Context>
      <TagsInput.Input placeholder="Add a topic" />
    </TagsInput.Control>
    <TagsInput.Context>
      {#snippet render(tags)}<small>{5 - tags().value.length} topics left</small>{/snippet}
    </TagsInput.Context>
    <TagsInput.HiddenInput name="topics" />
  </TagsInput.Root>
</Field.Root>
```
