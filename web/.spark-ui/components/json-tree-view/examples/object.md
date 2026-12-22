# JsonTreeView / object

Use the assembled component.

```svelte
<script lang="ts">
  import { JsonTreeView } from '$lib/components/ui/json-tree-view'
</script>

<JsonTreeView
  label="Build manifest"
  data={{ name: 'spark-ui', version: '1.4.0', files: 312, targets: ['react', 'svelte'] }}
  parts={{
    root: { defaultExpandedDepth: 1, quotesOnKeys: true, maxPreviewItems: 2 },
    tree: { class: 'manifest-tree' },
  }}
/>
```
