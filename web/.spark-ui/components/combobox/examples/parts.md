# Combobox / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Combobox, createListCollection } from '$lib/components/ui/combobox'

  const frameworks = [
    { value: 'react', label: 'React', group: 'Libraries' },
    { value: 'svelte', label: 'Svelte', group: 'Libraries' },
    { value: 'next', label: 'Next.js', group: 'Meta-frameworks' },
    { value: 'sveltekit', label: 'SvelteKit', group: 'Meta-frameworks' },
  ]

  let query = $state('')
  const collection = $derived(
    createListCollection({
      items: frameworks.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())),
    }),
  )
  const groups = $derived([...new Set(collection.items.map((item) => item.group))])
  import { Field } from '$lib/components/ui/field'
</script>

<Field.Root>
  <Field.Label>Framework</Field.Label>
  <Combobox.Root
    {collection}
    onInputValueChange={({ inputValue, reason }) => (query = reason === 'input-change' ? inputValue : '')}
  >
    <Combobox.Control>
      <Combobox.Input placeholder="Type to filter" />
      <Combobox.ClearTrigger aria-label="Clear value">×</Combobox.ClearTrigger>
      <Combobox.Trigger aria-label="Show frameworks">▾</Combobox.Trigger>
    </Combobox.Control>
    <Combobox.Positioner>
      <Combobox.Content>
        <Combobox.Empty>Nothing matches “{query}”</Combobox.Empty>
        <!-- Build groups from the filtered collection so empty groups disappear. -->
        {#each groups as group (group)}
          <Combobox.ItemGroup>
            <Combobox.ItemGroupLabel>{group}</Combobox.ItemGroupLabel>
            {#each collection.items.filter((item) => item.group === group) as item (item.value)}
              <Combobox.Item {item} data-combo="block">
                <span data-combo="mid"><Combobox.ItemText>{item.label}</Combobox.ItemText></span>
                <span data-combo="trailing"><Combobox.ItemIndicator>✓</Combobox.ItemIndicator></span>
              </Combobox.Item>
            {/each}
          </Combobox.ItemGroup>
        {/each}
      </Combobox.Content>
    </Combobox.Positioner>
  </Combobox.Root>
</Field.Root>
```
