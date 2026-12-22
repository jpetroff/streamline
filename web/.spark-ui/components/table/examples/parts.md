# Table / parts

Compose a caption, row headings and a totals footer.

```svelte
<script lang="ts">
  import { Table } from '$lib/components/ui/table'
</script>

<Table.Container>
  <Table.Root>
    <Table.Caption>Team seats</Table.Caption>
    <Table.Header>
      <Table.Row>
        <Table.HeaderCell>Team</Table.HeaderCell>
        <Table.HeaderCell>Used</Table.HeaderCell>
        <Table.HeaderCell>Available</Table.HeaderCell>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      <Table.Row>
        <Table.HeaderCell scope="row">Design</Table.HeaderCell>
        <Table.Cell>12</Table.Cell>
        <Table.Cell>3</Table.Cell>
      </Table.Row>
      <Table.Row>
        <Table.HeaderCell scope="row">Engineering</Table.HeaderCell>
        <Table.Cell>19</Table.Cell>
        <Table.Cell>6</Table.Cell>
      </Table.Row>
    </Table.Body>
    <Table.Footer>
      <Table.Row>
        <Table.HeaderCell scope="row">Total</Table.HeaderCell>
        <Table.Cell>31</Table.Cell>
        <Table.Cell>9</Table.Cell>
      </Table.Row>
    </Table.Footer>
  </Table.Root>
</Table.Container>
```
