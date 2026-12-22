# Table

Compare values across rows and columns in a native HTML table. Wide content scrolls within the table container.

```svelte
<script lang="ts">
  import { Table } from '$lib/components/ui/table'
</script>

<Table caption="Inventory">
  <Table.Header>
    <Table.Row>
      <Table.HeaderCell>Product</Table.HeaderCell>
      <Table.HeaderCell>Units</Table.HeaderCell>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.HeaderCell scope="row">Notebook</Table.HeaderCell>
      <Table.Cell>12</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

For stacked records in narrow spaces, see `component structured-list`.

Registry item `table-svelte`. See `guide installation` if missing.
