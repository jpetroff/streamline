# Marquee

Scroll repeated content. Offer a pause option and a static alternative for reduced motion.

```svelte
<script lang="ts">
  import { Marquee } from '$lib/components/ui/marquee'
</script>

{#snippet first()}Overview{/snippet}
{#snippet second()}Details{/snippet}
<Marquee items={[first, second]} />
```

The track repeats the supplied content.

Registry item: `marquee-svelte`. See `guide installation` if missing.
