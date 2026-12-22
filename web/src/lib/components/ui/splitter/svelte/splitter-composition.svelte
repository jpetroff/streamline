<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { SplitterProps } from '../index.ts'
  import { Splitter as ComponentParts } from './ark/index.ts'

  let { panels, resizeLabel = 'Resize panels', parts = {} }: SplitterProps = $props()
  const config = $derived(panels.map(({ id, minSize, maxSize }) => ({ id, minSize, maxSize })))
  const defaultSize = $derived(
    panels.every((panel) => panel.size != null) ? panels.map((panel) => panel.size as number) : undefined,
  )
</script>

<ComponentParts.Root {...parts.root} panels={config} {defaultSize}>
  {#each panels as panel, index (panel.id)}
    {#if index > 0}
      <ComponentParts.ResizeTrigger {...parts.resizeTrigger} id={`${panels[index - 1].id}:${panel.id}`} aria-label={resizeLabel}>
        <ComponentParts.ResizeTriggerIndicator {...parts.resizeTriggerIndicator} />
      </ComponentParts.ResizeTrigger>
    {/if}
    <ComponentParts.Panel {...parts.panel} id={panel.id}>{@render panel.content()}</ComponentParts.Panel>
  {/each}
</ComponentParts.Root>
