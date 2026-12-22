<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { FloatingPanel } from '$lib/components/ui/floating-panel';
  import { Portal } from '$lib/components/ui/portal';
  import Help from '@tabler/icons-svelte-runes/icons/help';
  import X from '@tabler/icons-svelte-runes/icons/x';
  import { tick } from 'svelte';
  import { registerOverlay } from '$lib/keyboard-context';
  import { COLUMNS_PANEL } from '$lib/side-panels';
  import type { JSONValue } from '$lib/transport/types';
  import type { ViewerState } from '$lib/transport/viewer-state';
  type HelpTopic = 'columns' | 'filters';
  let { fields, viewer, context, active = $bindable() }: {
    fields?: Record<string, JSONValue>;
    viewer: ViewerState;
    context: HelpTopic;
    active?: HelpTopic;
  } = $props();

  const open = $derived(active === context);
  let panelSize = $state({ width: 480, height: 320 });
  let restoreFocus = $state(true);

  function initialPosition({ triggerRect }: { triggerRect: DOMRect | null }) {
    const sidebar = document.getElementById(COLUMNS_PANEL.id)?.getBoundingClientRect();
    const right = window.innerWidth - panelSize.width - 8;
    const bottom = window.innerHeight - panelSize.height - 8;
    return {
      x: Math.max(8, Math.min((sidebar?.right ?? 0) + 8, right)),
      y: Math.max(8, right < (triggerRect?.right ?? 0) ? bottom : Math.min(triggerRect?.top ?? 0, bottom)),
    };
  }

  registerOverlay({
    open: () => open, modal: false, contains: () => false,
    close: async () => {
      // The invoking keyboard command owns the next focus target.
      restoreFocus = false;
      active = undefined;
      await tick();
    },
  });
</script>

<FloatingPanel.Root {open} closeOnEscape lazyMount unmountOnExit allowOverflow={false}
  restoreFocus={restoreFocus && (!active || open)}
  bind:size={panelSize} minSize={{ width: 240, height: 140 }}
  getAnchorPosition={initialPosition}
  onOpenChange={({ open }) => {
    if (open) {
      restoreFocus = true;
      panelSize = {
        width: Math.min(480, window.innerWidth - 16),
        height: Math.min(320, window.innerWidth < 600 ? window.innerHeight * 0.4 : window.innerHeight - 16),
      };
    }
    active = open ? context : undefined;
  }}>
  <FloatingPanel.Trigger>
    {#snippet asChild(props)}
      <Button {...props()} variant="ghost" aria-expanded={open} aria-label={`Sample log entry for ${context}`} title={`Help with ${context} and sample log entry`}>
        {#snippet icon()}<Help />{/snippet}
      </Button>
    {/snippet}
  </FloatingPanel.Trigger>
  <Portal>
    <FloatingPanel.Positioner class="sample-positioner">
      <FloatingPanel.Content class="sample-log">
        <FloatingPanel.DragTrigger>
          <FloatingPanel.Header>
            <FloatingPanel.Title>Sample log entry</FloatingPanel.Title>
            <FloatingPanel.CloseTrigger>
              {#snippet asChild(props)}
                <Button {...props()} variant="ghost" aria-label="Close sample log entry" title="Close">
                  {#snippet icon()}<X />{/snippet}
                </Button>
              {/snippet}
            </FloatingPanel.CloseTrigger>
          </FloatingPanel.Header>
        </FloatingPanel.DragTrigger>
        <FloatingPanel.Body data-layout="column" tabindex={0} role="region" aria-label="Sample log help">
          <p>
            {#if context === 'columns'}
              Enter one field per line. <code>timestamp</code>, <code>severity</code>, and <code>message</code> use normalized values.
              Use dot notation for nested JSON fields such as <code>request.host</code>.
            {:else}
              Filters apply to structured log entries. All conditions must match, in order. Text ignores case.
              Use original JSON fields and dot notation for nested objects, such as <code>request.host</code>.
              Add a condition or import JSON.
            {/if}
          </p>
          {#if fields}
            <pre role="region" aria-label="Sample JSON log entry">{JSON.stringify(fields, null, 2)}</pre>
          {:else}
            <p role="status">
              {#if viewer.session?.inputKind === 'raw'}No structured JSON fields are available.
              {:else if viewer.session?.inputStatus === 'eof' && viewer.session?.inputKind === 'records'}No structured fields were found in the loaded rows.
              {:else}Waiting for a structured log entry…{/if}
            </p>
          {/if}
        </FloatingPanel.Body>
        <FloatingPanel.ResizeTrigger axis="se" />
      </FloatingPanel.Content>
    </FloatingPanel.Positioner>
  </Portal>
</FloatingPanel.Root>

<style>
  /* Keep the persistent help below menus and modal backdrops. */
  :global(.sample-positioner) { z-index: calc(var(--s-overlay--base) - 2); }
  :global(.sample-log) {
    max-inline-size: calc(100vw - 16px);
    max-block-size: calc(100dvh - 16px);
    font-size: var(--font-size-caption);
    line-height: var(--line-height-body);
  }
  pre {
    font-size: calc(var(--font-size-caption) - 0.0625rem);
    line-height: var(--line-height-caption);
  }
</style>
