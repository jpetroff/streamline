# Carousel / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Carousel } from '$lib/components/ui/carousel'
</script>

{#snippet slide(title: string, color: string)}
  <article style="aspect-ratio: 16 / 9; padding: 1rem; background: {color}; color: white">
    <h3>{title}</h3>
    <p>Any markup can be a slide.</p>
  </article>
{/snippet}
{#snippet harbor()}{@render slide('Harbor', '#5b6ee1')}{/snippet}
{#snippet oldTown()}{@render slide('Old town', '#e15b8a')}{/snippet}
{#snippet market()}{@render slide('Market', '#3aa881')}{/snippet}

<Carousel slides={[harbor, oldTown, market]}>
  {#snippet prevIcon()}←{/snippet}
  {#snippet nextIcon()}→{/snippet}
</Carousel>
```
