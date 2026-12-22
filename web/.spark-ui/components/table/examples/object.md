# Table / object

Render a record per row with team tags and a per-member access control.

```svelte
<script lang="ts">
  import { Table } from '$lib/components/ui/table'
  import { ListItem } from '$lib/components/ui/list-item'
  import { Tag } from '$lib/components/ui/tag'
  import { Button } from '$lib/components/ui/button'

  const members = [
    { name: 'Sofia Chen', email: 'sofia@example.com', teams: ['Design', 'Research'], role: 'Editor' },
    { name: 'Marcus Reid', email: 'marcus@example.com', teams: ['Engineering'], role: 'Admin' },
    { name: 'Nina Patel', email: 'nina@example.com', teams: ['Design', 'Mobile'], role: 'Viewer' },
  ]
  let paused = $state<string[]>([])
</script>

<Table aria-label="Workspace members" style="min-inline-size: 36rem">
  <Table.Header>
    <Table.Row>
      <Table.HeaderCell>Member</Table.HeaderCell>
      <Table.HeaderCell>Teams</Table.HeaderCell>
      <Table.HeaderCell>Role</Table.HeaderCell>
      <Table.HeaderCell>Access</Table.HeaderCell>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each members as { name, email, teams, role } (email)}
      {@const inactive = paused.includes(email)}
      {@const action = inactive ? 'Resume' : 'Pause'}
      <Table.Row>
        <Table.Cell><ListItem label={name} description={email} /></Table.Cell>
        <Table.Cell>
          <div data-layout="row wrap">
            {#each teams as team (team)}<Tag>{team}</Tag>{/each}
          </div>
        </Table.Cell>
        <Table.Cell>{role}</Table.Cell>
        <Table.Cell>
          <Button type="button" variant="outline" aria-label={action + ' access for ' + name}
            onclick={() => paused = inactive ? paused.filter(id => id !== email) : [...paused, email]}>
            {action}
          </Button>
        </Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table>
```
