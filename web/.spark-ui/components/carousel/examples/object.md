# Carousel / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Carousel } from '$lib/components/ui/carousel'
</script>

{#snippet harbor()}<div role="img" aria-label="Harbor" class="photo harbor"></div>{/snippet}
{#snippet oldTown()}<div role="img" aria-label="Old town" class="photo old-town"></div>{/snippet}
{#snippet market()}<div role="img" aria-label="Market" class="photo market"></div>{/snippet}

<Carousel
  slides={[harbor, oldTown, market]}
  prevLabel="Previous photo"
  nextLabel="Next photo"
  parts={{
    root: { slidesPerPage: 2, spacing: '0.5rem', loop: true },
    item: { class: 'photo-slide' },
  }}
/>
```
