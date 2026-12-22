# Highlight

Mark matching search terms within plain text. Preserve the full text so matches retain their context.

```svelte
<script lang="ts">
  import { Highlight } from '$lib/components/ui/highlight'
</script>

<Highlight text="Components you own" query="own" />
```

text is the complete string. query accepts a string or an array of search terms.

Registry item: `highlight-svelte`. See `guide installation` if missing.
