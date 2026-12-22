<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { Popover } from '$lib/components/ui/popover';
  import { Portal } from '$lib/components/ui/portal';
  import { tick } from 'svelte';
  import { registerOverlay } from '$lib/keyboard-context';
  import type { JSONValue } from '$lib/transport/types';
  import type { ViewerState } from '$lib/transport/viewer-state';
  let { fields, viewer, context }: { fields?: Record<string, JSONValue>; viewer: ViewerState; context: string } = $props();
  let open = $state(false);
  let restoreFocus = $state(true);
  registerOverlay({
    open: () => open, modal: false, contains: () => false,
    close: async () => {
      // The invoking keyboard command owns the next focus target.
      restoreFocus = false;
      open = false;
      await tick();
    },
  });
</script>

<Popover.Root bind:open {restoreFocus} portalled onOpenChange={({ open }) => { if (open) restoreFocus = true; }}
  positioning={{ placement: 'right-start', gutter: 8 }} lazyMount unmountOnExit>
  <Popover.Trigger>
    {#snippet asChild(props)}
      <Button.Root {...props()} variant="ghost" data-icon-only aria-label={`Sample log entry for ${context}`}>?</Button.Root>
    {/snippet}
  </Popover.Trigger>
  <Portal>
    <Popover.Positioner>
      <Popover.Content class="sample-log">
        <header data-layout="popover-header row between">
          <Popover.Title>Sample log entry</Popover.Title>
          <Popover.CloseTrigger>
            {#snippet asChild(props)}
              <Button {...props()} variant="ghost" aria-label="Close sample log entry">Close</Button>
            {/snippet}
          </Popover.CloseTrigger>
        </header>
        <div data-layout="popover-content column">
          <Popover.Description>Original JSON fields. Use dot notation for nested objects.</Popover.Description>
          {#if fields}
            <!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard users must be able to scroll the sample.) -->
            <pre role="region" tabindex="0" data-layout="outer" data-spark-layer="0" aria-label="Sample JSON log entry">{JSON.stringify(fields, null, 2)}</pre>
          {:else}
            <p class="muted" role="status">
              {#if viewer.session?.inputKind === 'raw'}No structured JSON fields are available.
              {:else if viewer.session?.inputStatus === 'eof' && viewer.session?.inputKind === 'records'}No structured fields were found in the loaded rows.
              {:else}Waiting for a structured log entry…{/if}
            </p>
          {/if}
        </div>
      </Popover.Content>
    </Popover.Positioner>
  </Portal>
</Popover.Root>

<style>
  :global(.sample-log) { inline-size: min(32rem, 90vw); }
  pre { max-height: min(28rem, 60vh); overflow: auto; }
</style>
