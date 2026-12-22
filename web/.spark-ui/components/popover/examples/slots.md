# Popover / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Popover } from '$lib/components/ui/popover'
</script>

<Popover>
  {#snippet trigger()}<span role="img" aria-label="About pricing">ⓘ</span>{/snippet}
  {#snippet title()}How billing works{/snippet}
  {#snippet description()}You pay <strong>per seat</strong>, billed monthly.{/snippet}
  {#snippet closeLabel()}Got it{/snippet}
  <a href="#pricing">See all plans</a>
</Popover>
```
