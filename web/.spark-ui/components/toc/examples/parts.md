# Toc / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Toc } from '$lib/components/ui/toc'

  const headings = [
    { value: 'parts-install', label: 'Install', depth: 2 },
    { value: 'parts-usage', label: 'Usage', depth: 2 },
    { value: 'parts-props', label: 'Props', depth: 3 },
  ]
  let article = $state<HTMLElement | null>(null)
</script>

<Toc.Root items={headings} scrollEl={() => article}>
  <div style="display: grid; grid-template-columns: 1fr 10rem; gap: 1rem">
    <article bind:this={article} style="block-size: 12rem; overflow: auto">
      {#each headings as { value, label } (value)}
        <section>
          <h3 id={value}>{label}</h3>
          <p>{'Spark distributes editable source. '.repeat(8)}</p>
        </section>
      {/each}
    </article>
    <Toc.Nav>
      <Toc.Title>Contents</Toc.Title>
      <Toc.List>
        <Toc.Indicator />
        {#each headings as item (item.value)}
          <Toc.Item {item}>
            <Toc.Link data-combo="block" href={`#${item.value}`}>
              <span data-combo="mid"><span>{item.label}</span></span>
            </Toc.Link>
          </Toc.Item>
        {/each}
      </Toc.List>
    </Toc.Nav>
  </div>
</Toc.Root>
```
