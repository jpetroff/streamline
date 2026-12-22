# Marquee / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Marquee } from '$lib/components/ui/marquee'
</script>

{#snippet shipping()}Free shipping over €50{/snippet}
{#snippet returns()}30-day returns{/snippet}
{#snippet carbon()}Carbon-neutral delivery{/snippet}

<Marquee
  items={[shipping, returns, carbon]}
  edges={false}
  parts={{
    root: { speed: 40, reverse: true, 'aria-label': 'Store benefits' },
    item: { class: 'benefit' },
  }}
/>
```
