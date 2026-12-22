# Toc

Navigate document headings via a table of contents. Match links to stable heading IDs.

```svelte
<script lang="ts">
  import { Toc } from '$lib/components/ui/toc'
</script>

<Toc items={[{ value: 'intro', label: 'Intro', depth: 2 }]}><h2 id="intro">Intro</h2></Toc>
```

The outline tracks heading targets.

Registry item: `toc-svelte`. See `guide installation` if missing.
