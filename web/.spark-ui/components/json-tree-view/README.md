# JsonTreeView

Inspect nested JSON data as an expandable tree. Use a meaningful label and bound the height of large results.

```svelte
<script lang="ts">
  import { JsonTreeView } from '$lib/components/ui/json-tree-view'
</script>

<JsonTreeView label="Settings" data={{ theme: "modern" }} />
```

The viewer builds a tree from data.

Registry item: `json-tree-view-svelte`. See `guide installation` if missing.
