# Tabs / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Tabs } from '$lib/components/ui/tabs'
</script>

{#snippet eye()}👁{/snippet}
{#snippet code()}⟨⟩{/snippet}
{#snippet preview()}<button type="button" style="padding: 0.5rem 1rem">Hello</button>{/snippet}
{#snippet source()}<pre>{'<button>Hello</button>'}</pre>{/snippet}

<Tabs
  label="Example"
  items={[
    { value: 'preview', label: 'Preview', icon: eye, content: preview },
    { value: 'code', label: 'Code', icon: code, content: source },
  ]}
/>
```
