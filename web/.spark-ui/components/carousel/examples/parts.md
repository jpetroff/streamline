# Carousel / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { Carousel } from '$lib/components/ui/carousel'

  const slides = ['#5b6ee1', '#e15b8a', '#3aa881', '#d8a03a']
</script>

<Carousel.Root slideCount={slides.length} loop>
  <Carousel.ItemGroup>
    {#each slides as color, index (color)}
      <Carousel.Item {index}>
        <figure style="margin: 0; aspect-ratio: 16 / 9; background: {color}">
          <figcaption>Slide {index + 1}</figcaption>
        </figure>
      </Carousel.Item>
    {/each}
  </Carousel.ItemGroup>
  <!-- Controls below the slides instead of beside them. -->
  <Carousel.Control>
    <Carousel.PrevTrigger aria-label="Previous slide">
      {#snippet asChild(props)}
        <Button variant="ghost" {...props()}>{#snippet icon()}‹{/snippet}</Button>
      {/snippet}
    </Carousel.PrevTrigger>
    <Carousel.IndicatorGroup>
      {#each slides as color, index (color)}
        <Carousel.Indicator {index} />
      {/each}
    </Carousel.IndicatorGroup>
    <Carousel.NextTrigger aria-label="Next slide">
      {#snippet asChild(props)}
        <Button variant="ghost" {...props()}>{#snippet icon()}›{/snippet}</Button>
      {/snippet}
    </Carousel.NextTrigger>
  </Carousel.Control>
</Carousel.Root>
```
