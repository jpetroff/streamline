<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { ToggleGroupProps } from '../index.ts'
  import { ToggleGroup as ComponentParts } from './ark/index.ts'

  let { label, items, parts = {} }: ToggleGroupProps = $props()
</script>

<ComponentParts.Root {...parts.root} aria-label={label}>
  {#each items as item (item.value)}
    {@const iconOnly = item.iconOnly && item.icon != null}
    <ComponentParts.Item data-combo={iconOnly ? 'block square' : 'block'} {...parts.item} value={item.value} disabled={item.disabled} data-icon-only={iconOnly ? '' : undefined} title={iconOnly ? item.label : undefined}>
      {#if item.icon}<span data-slot="icon" data-combo="leading" aria-hidden="true">{@render item.icon()}</span>{/if}
      {#if iconOnly}<span class="spark-visually-hidden">{item.label}</span>{:else}<span data-combo="mid"><span>{item.label}</span></span>{/if}
    </ComponentParts.Item>
  {/each}
</ComponentParts.Root>
