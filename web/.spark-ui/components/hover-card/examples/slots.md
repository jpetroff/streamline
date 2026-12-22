# HoverCard / slots

Supply custom content.

```svelte
<script lang="ts">
  import { HoverCard } from '$lib/components/ui/hover-card'
</script>

<HoverCard>
  {#snippet trigger()}<span aria-hidden="true">🐙</span> spark-ui{/snippet}
  <strong>spark-ui</strong>
  <p>Components you own, for React and Svelte.</p>
  <small>★ 1.2k · MIT</small>
</HoverCard>
```
