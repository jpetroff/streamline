# Splitter / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Splitter } from '$lib/components/ui/splitter'
</script>

{#snippet inbox()}
  <ul aria-label="Messages">
    <li><strong>Ada</strong> — Release plan</li>
    <li><strong>Alan</strong> — Q3 roadmap</li>
  </ul>
{/snippet}
{#snippet message()}
  <article><h4>Release plan</h4><p>Ship on Friday.</p></article>
{/snippet}

<Splitter
  parts={{ root: { style: 'block-size: 12rem' } }}
  panels={[
    { id: 'inbox', size: 40, content: inbox },
    { id: 'message', size: 60, content: message },
  ]}
/>
```
