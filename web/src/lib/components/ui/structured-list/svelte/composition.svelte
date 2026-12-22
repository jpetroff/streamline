<script lang="ts">
  import { cn } from '../../_spark/utils/spark-utils.ts'
  import type { StructuredListProps } from '../index.ts'
  import Root from './root.svelte'
  import Header from './header.svelte'
  import HeaderCell from './header-cell.svelte'
  import Body from './body.svelte'

  let { columns, children, showHeader = true, parts = {}, class: className, ...props }: StructuredListProps = $props()
</script>

<Root {...props} {...parts.root} {columns} class={cn(className, parts.root?.class)}>
  {#if showHeader}
    <Header {...parts.header}>
      {#each columns as column (column.key)}
        <HeaderCell {...parts.headerCell}>{column.label}</HeaderCell>
      {/each}
    </Header>
  {/if}
  <Body {...parts.body}>{@render children?.()}</Body>
</Root>
