<script lang="ts">
  import { cn } from '../../_spark/utils/spark-utils.ts'
  import type { TableProps } from '../index.ts'
  import Container from './container.svelte'
  import Root from './root.svelte'
  import Caption from './caption.svelte'

  let { caption, children, parts = {}, class: className, ...props }: TableProps = $props()
</script>

<Container {...parts.container}>
  <Root {...props} {...parts.root} class={cn(className, parts.root?.class)}>
    {#if caption != null}
      <Caption {...parts.caption}>
        {#if typeof caption === 'function'}{@render caption()}{:else}{caption}{/if}
      </Caption>
    {/if}
    {@render children?.()}
  </Root>
</Container>
