# Splitter / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Splitter } from '$lib/components/ui/splitter'
</script>

<Splitter.Root
  panels={[{ id: 'files', minSize: 20 }, { id: 'editor' }]}
  defaultSize={[30, 70]}
  style="block-size: 12rem"
>
  <Splitter.Panel id="files">
    <nav aria-label="Files">
      <ul>
        <li>index.ts</li>
        <li>styles.css</li>
      </ul>
    </nav>
  </Splitter.Panel>
  <Splitter.ResizeTrigger id="files:editor" aria-label="Resize file tree">
    <Splitter.ResizeTriggerIndicator />
  </Splitter.ResizeTrigger>
  <Splitter.Panel id="editor">
    <pre>export const answer = 42</pre>
  </Splitter.Panel>
</Splitter.Root>
```
