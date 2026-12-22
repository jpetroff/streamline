# Marquee / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Marquee } from '$lib/components/ui/marquee'
</script>

{#snippet review(quote: string, author: string)}
  <blockquote style="margin: 0"><span aria-hidden="true">★</span> “{quote}” — <cite>{author}</cite></blockquote>
{/snippet}
{#snippet ada()}{@render review('Shipped in a day', 'Ada')}{/snippet}
{#snippet alan()}{@render review('Finally, components I own', 'Alan')}{/snippet}
{#snippet grace()}{@render review('Svelte and React, same API', 'Grace')}{/snippet}

<Marquee items={[ada, alan, grace]} />
```
