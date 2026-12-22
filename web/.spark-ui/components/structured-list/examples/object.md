# StructuredList / object

Configure the assembled component.

```svelte
<script lang="ts">
  import { StructuredList } from '$lib/components/ui/structured-list'
  import { ListItem } from '$lib/components/ui/list-item'
  import { Tag } from '$lib/components/ui/tag'
  import { Button } from '$lib/components/ui/button'

  const columns = [
    { key: 'name', label: 'Project', width: 'minmax(0, 3fr)' },
    { key: 'tags', label: 'Topics', width: 'minmax(0, 2fr)' },
    { key: 'actions', label: 'Actions', width: 'auto', hideStackedLabel: true },
  ]
  const projects = [
    { name: 'Design library', team: 'Design systems', tags: ['Components', 'Tokens'] },
    { name: 'Help center', team: 'Customer experience', tags: ['Content', 'Search', 'Accessibility'] },
    { name: 'Mobile checkout', team: 'Commerce', tags: ['Payments', 'Mobile'] },
  ]
  let pinned = $state<string[]>([])
  let archived = $state<string[]>([])
  function toggle(values: string[], name: string) {
    return values.includes(name) ? values.filter(value => value !== name) : [...values, name]
  }
</script>

<StructuredList {columns} aria-label="Projects">
  {#each projects as {name, team, tags} (name)}
    <StructuredList.Row>
      <StructuredList.Cell column="name">
        <ListItem label={name} description={archived.includes(name) ? 'Archived' : team} />
      </StructuredList.Cell>
      <StructuredList.Cell column="tags">
        {#each tags as topic (topic)}<Tag>{topic}</Tag>{/each}
      </StructuredList.Cell>
      <StructuredList.Cell column="actions">
        <Button variant="ghost" aria-label={'Pin ' + name} aria-pressed={pinned.includes(name)}
          onclick={() => pinned = toggle(pinned, name)}>{pinned.includes(name) ? 'Pinned' : 'Pin'}</Button>
        <Button variant="outline" aria-label={(archived.includes(name) ? 'Restore ' : 'Archive ') + name}
          onclick={() => archived = toggle(archived, name)}>{archived.includes(name) ? 'Restore' : 'Archive'}</Button>
      </StructuredList.Cell>
    </StructuredList.Row>
  {/each}
</StructuredList>
```
