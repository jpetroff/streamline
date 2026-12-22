<!-- Editable composition. See the public component index for its documented prop API and usage. -->
<script lang="ts">
  import type { DialogProps } from '../index.ts'
  import { Dialog } from './ark/index.ts'
  import IconX from '@tabler/icons-svelte-runes/icons/x'
  import { Button } from '../../button/index.ts'
  import { cn } from '../../_spark/utils/spark-utils.ts'

  let { title, description, trigger, children, footer, closeLabel, parts = {} }: DialogProps = $props()
</script>

<Dialog.Root {...parts.root}>
  <!-- A snippet renders its own element as the trigger; a string is plain text in a native button. -->
  {#if typeof trigger === 'string'}
    <Dialog.Trigger {...parts.trigger} class={cn('spark-text-trigger', parts.trigger?.class)}>
      {trigger}
    </Dialog.Trigger>
  {:else if trigger}
    <Dialog.Trigger {...parts.trigger} asChild={trigger} />
  {/if}
  <Dialog.Backdrop {...parts.backdrop} />
  <Dialog.Positioner {...parts.positioner}>
    <Dialog.Content {...parts.content}>
      <header data-layout="modal-header row start between">
        <Dialog.Title {...parts.title}>{@render title()}</Dialog.Title>
        <Dialog.CloseTrigger aria-label={closeLabel ? undefined : 'Close'} {...parts.closeTrigger}>
          {#snippet asChild(props)}
            {#if closeLabel}
              <Button variant="outline" {...props()}>{@render closeLabel()}</Button>
            {:else}
              <Button variant="inline" backdrop {...props()}>
                {#snippet icon()}<IconX />{/snippet}
              </Button>
            {/if}
          {/snippet}
        </Dialog.CloseTrigger>
      </header>
      {#if description || children}
        <div data-layout="modal-content column">
          {#if description}
            <Dialog.Description {...parts.description}>{@render description()}</Dialog.Description>
          {/if}
          {@render children?.()}
        </div>
      {/if}
      {#if footer}
        <footer data-layout="modal-footer row wrap">{@render footer()}</footer>
      {/if}
    </Dialog.Content>
  </Dialog.Positioner>
</Dialog.Root>
