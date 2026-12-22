# Collapsible / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Collapsible } from '$lib/components/ui/collapsible'
</script>

<Collapsible>
  {#snippet trigger()}Advanced settings <small>(3)</small>{/snippet}
  {#snippet indicator()}⌄{/snippet}
  <label><input type="checkbox" /> Enable telemetry</label>
</Collapsible>
```
