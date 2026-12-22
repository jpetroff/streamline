<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { FloatingPanelProps } from '../index.ts'
  import { FloatingPanel as ComponentParts } from './ark/index.ts'
  import { Button } from '../../button/index.ts'
  import { cn } from '../../_spark/utils/spark-utils.ts'

  let { title, trigger, closeLabel, children, parts = {} }: FloatingPanelProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <!-- A snippet renders its own element as the trigger; a string is plain text in a native button. -->
  {#if typeof trigger === 'string'}
    <ComponentParts.Trigger {...parts.trigger} class={cn('spark-text-trigger', parts.trigger?.class)}>
      {trigger}
    </ComponentParts.Trigger>
  {:else}
    <ComponentParts.Trigger {...parts.trigger} asChild={trigger} />
  {/if}
  <ComponentParts.Positioner {...parts.positioner}>
    <ComponentParts.Content {...parts.content}>
      <ComponentParts.DragTrigger {...parts.dragTrigger}>
        <ComponentParts.Header {...parts.header}>
          <ComponentParts.Title {...parts.title}>{@render title()}</ComponentParts.Title>
          <ComponentParts.Control {...parts.control}>
            <ComponentParts.CloseTrigger {...parts.closeTrigger}>
              {#snippet asChild(props)}
                <Button variant="ghost" size="sm" {...props()}>
                  {#if closeLabel}{@render closeLabel()}{:else}Close{/if}
                </Button>
              {/snippet}
            </ComponentParts.CloseTrigger>
          </ComponentParts.Control>
        </ComponentParts.Header>
      </ComponentParts.DragTrigger>
      <ComponentParts.Body {...parts.body}>{@render children?.()}</ComponentParts.Body>
      <ComponentParts.ResizeTrigger {...parts.resizeTrigger} axis="se" />
    </ComponentParts.Content>
  </ComponentParts.Positioner>
</ComponentParts.Root>
