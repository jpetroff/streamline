# Collapsible / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Collapsible } from '$lib/components/ui/collapsible'
</script>

<Collapsible.Root defaultOpen>
  <header style="display: flex; align-items: center; justify-content: space-between">
    <h3 style="margin: 0">Release notes</h3>
    <Collapsible.Trigger data-combo="block square" aria-label="Toggle release notes">
      <Collapsible.Indicator aria-hidden="true">▾</Collapsible.Indicator>
    </Collapsible.Trigger>
  </header>
  <Collapsible.Content>
    <ul>
      <li>New date picker presets</li>
      <li>Faster combobox filtering</li>
    </ul>
  </Collapsible.Content>
</Collapsible.Root>
```
