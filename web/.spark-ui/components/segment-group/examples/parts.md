# SegmentGroup / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { SegmentGroup } from '$lib/components/ui/segment-group'
  import { Fieldset } from '$lib/components/ui/fieldset'
</script>

<Fieldset.Root>
  <Fieldset.Legend>Layout</Fieldset.Legend>
  <SegmentGroup.Root defaultValue="grid" name="layout">
    <SegmentGroup.Indicator />
    <SegmentGroup.Item value="list" data-combo="block">
      <SegmentGroup.ItemControl />
      <span data-slot="icon" data-combo="leading" aria-hidden="true">☰</span>
      <span data-combo="mid"><SegmentGroup.ItemText>List</SegmentGroup.ItemText></span>
      <SegmentGroup.ItemHiddenInput />
    </SegmentGroup.Item>
    <SegmentGroup.Item value="grid" data-combo="block">
      <SegmentGroup.ItemControl />
      <span data-slot="icon" data-combo="leading" aria-hidden="true">▦</span>
      <span data-combo="mid"><SegmentGroup.ItemText>Grid <small>(beta)</small></SegmentGroup.ItemText></span>
      <SegmentGroup.ItemHiddenInput />
    </SegmentGroup.Item>
  </SegmentGroup.Root>
</Fieldset.Root>
```
