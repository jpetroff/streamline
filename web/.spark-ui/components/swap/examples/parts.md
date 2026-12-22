# Swap / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Swap } from '$lib/components/ui/swap'

  let dark = $state(false)
</script>

<button type="button" aria-pressed={dark} onclick={() => (dark = !dark)}>
  <Swap.Root swap={dark}>
    <Swap.Indicator type="on"><span aria-label="Dark theme">🌙</span></Swap.Indicator>
    <Swap.Indicator type="off"><span aria-label="Light theme">☀</span></Swap.Indicator>
  </Swap.Root>
</button>
```
