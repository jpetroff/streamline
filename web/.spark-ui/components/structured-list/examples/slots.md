# StructuredList / slots

Supply custom content.

```svelte
<script lang="ts">
  import { StructuredList } from '$lib/components/ui/structured-list'
  import { ListItem } from '$lib/components/ui/list-item'
  import { Tag } from '$lib/components/ui/tag'
  const columns = [{ key: 'feature', label: 'Feature' }, { key: 'included', label: 'Included' }]
</script>

<StructuredList columns={columns} aria-label="Plan">
  <StructuredList.Row>
    <StructuredList.Cell column="feature">
      <ListItem label="Language support" description="Available in every workspace" />
    </StructuredList.Cell>
    <StructuredList.Cell column="included"><Tag>English</Tag><Tag>French</Tag></StructuredList.Cell>
  </StructuredList.Row>
</StructuredList>
```
