# StructuredList

Read labeled records in aligned columns that stack inside narrow containers.

```svelte
<script lang="ts">
  import { StructuredList } from '$lib/components/ui/structured-list'
</script>

<StructuredList aria-label="Plans" columns={[{ key: 'name', label: 'Plan' }, { key: 'price', label: 'Price' }]}>
  <StructuredList.Row>
    <StructuredList.Cell column="name">Studio</StructuredList.Cell>
    <StructuredList.Cell column="price">$12 / month</StructuredList.Cell>
  </StructuredList.Row>
</StructuredList>
```

Rows group content. Put interactions inside cells. Use a semantic table for complex tabular data.

Registry item `structured-list-svelte`. See `guide installation` if missing.
