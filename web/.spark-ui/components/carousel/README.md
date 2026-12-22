# Carousel

Step through slides. Label previous and next controls and provide a way to pause automatic rotation.

```svelte
<script lang="ts">
  import { Carousel } from '$lib/components/ui/carousel'
</script>

{#snippet first()}Overview{/snippet}
{#snippet second()}Details{/snippet}
<Carousel slides={[first, second]} />
```

Slides share a viewport and navigation controls.

Registry item: `carousel-svelte`. See `guide installation` if missing.
