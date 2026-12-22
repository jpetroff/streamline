# Toc / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Toc } from '$lib/components/ui/toc'

  const headings = [
    { value: 'slots-overview', label: 'Overview', depth: 2 },
    { value: 'slots-pricing', label: 'Pricing', depth: 2 },
  ]
</script>

<Toc items={headings} parts={{ content: { style: 'block-size: 10rem; overflow: auto' } }}>
  {#snippet title()}<span aria-hidden="true">☰</span> In this guide{/snippet}
  {#each headings as { value, label } (value)}
    <section>
      <h3 id={value}>{label}</h3>
      <p>{'Any markup scrolls here. '.repeat(10)}</p>
    </section>
  {/each}
</Toc>
```
