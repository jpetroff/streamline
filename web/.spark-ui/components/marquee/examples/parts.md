# Marquee / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Marquee } from '$lib/components/ui/marquee'

  const partners = ['Acme', 'Globex', 'Initech', 'Umbrella', 'Hooli']
</script>

<Marquee.Root pauseOnInteraction aria-label="Partners">
  <Marquee.Edge side="start" />
  <Marquee.Viewport>
    <Marquee.Content>
      {#each partners as name (name)}
        <Marquee.Item>
          <strong>{name}</strong>
          <span aria-hidden="true"> · </span>
        </Marquee.Item>
      {/each}
    </Marquee.Content>
  </Marquee.Viewport>
  <!-- Only a leading fade: the end edge is left out. -->
</Marquee.Root>
```
