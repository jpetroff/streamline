# Menu / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { Menu } from '$lib/components/ui/menu'

  let density = $state('comfortable')
</script>

<Menu.Root>
  <Menu.Trigger aria-label="Document actions">
    {#snippet asChild(props)}
      <Button variant="ghost" {...props()}>{#snippet icon()}⋯{/snippet}</Button>
    {/snippet}
  </Menu.Trigger>
  <Menu.Positioner>
    <Menu.Content>
      <Menu.ItemGroup>
        <Menu.ItemGroupLabel>File</Menu.ItemGroupLabel>
        <Menu.Item value="rename" data-combo="block">
          <span data-combo="mid"><Menu.ItemText>Rename…</Menu.ItemText></span>
        </Menu.Item>
        <Menu.Item value="duplicate" data-combo="block">
          <span data-combo="mid"><Menu.ItemText>Duplicate</Menu.ItemText></span>
        </Menu.Item>
      </Menu.ItemGroup>
      <Menu.Separator />
      <Menu.RadioItemGroup bind:value={density}>
        <Menu.ItemGroupLabel>Density</Menu.ItemGroupLabel>
        {#each ['compact', 'comfortable'] as density (density)}
          <Menu.RadioItem value={density} data-combo="block">
            <span data-combo="mid"><Menu.ItemText>{density}</Menu.ItemText></span>
            <span data-combo="trailing"><Menu.ItemIndicator>✓</Menu.ItemIndicator></span>
          </Menu.RadioItem>
        {/each}
      </Menu.RadioItemGroup>
    </Menu.Content>
  </Menu.Positioner>
</Menu.Root>
```
