<!-- Editable composition. See the public component index for its documented prop API and usage. -->
<script lang="ts">
  import type { PopoverProps } from '../index.ts'
  import { Popover } from './ark/index.ts'
  import IconX from '@tabler/icons-svelte-runes/icons/x'
  import { Button } from '../../button/index.ts'

  let { title, description, trigger, children, footer, closeLabel, parts = {} }: PopoverProps = $props()
</script>

<Popover.Root {...parts.root}>
  <Popover.Trigger {...parts.trigger}>
    {#if trigger}
      {@render trigger()}
    {:else}
      Open popover
    {/if}
  </Popover.Trigger>
  <Popover.Positioner {...parts.positioner}>
    <Popover.Content {...parts.content}>
      <header data-layout="popover-header row start between">
        <Popover.Title {...parts.title}>{@render title()}</Popover.Title>
        {#if closeLabel || parts.closeTrigger?.asChild}
          <Popover.CloseTrigger aria-label="" {...parts.closeTrigger}>
            {@render closeLabel?.()}
          </Popover.CloseTrigger>
        {:else}
          <Popover.CloseTrigger {...parts.closeTrigger}>
            {#snippet asChild(props)}
              <Button variant="inline" backdrop {...props()}>
                {#snippet icon()}<IconX />{/snippet}
              </Button>
            {/snippet}
          </Popover.CloseTrigger>
        {/if}
      </header>
      {#if description || children}
        <div data-layout="popover-content column">
          {#if description}
            <Popover.Description {...parts.description}>{@render description()}</Popover.Description>
          {/if}
          {@render children?.()}
        </div>
      {/if}
      {#if footer}
        <footer data-layout="popover-footer row wrap">{@render footer()}</footer>
      {/if}
    </Popover.Content>
  </Popover.Positioner>
</Popover.Root>
