# Drawer / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Drawer } from '$lib/components/ui/drawer'
</script>

<Drawer>
  {#snippet trigger()}<span aria-hidden="true">⚙</span> Filters{/snippet}
  {#snippet title()}Filters{/snippet}
  {#snippet description()}Showing <strong>128</strong> products{/snippet}
  {#snippet closeIcon()}✕{/snippet}
  <label><input type="checkbox" name="stock" /> In stock only</label>
</Drawer>
```
