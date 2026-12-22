<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { Tabs } from '$lib/components/ui/tabs';
  import { onMount, tick } from 'svelte';
  import Plus from '@tabler/icons-svelte-runes/icons/plus';
  import X from '@tabler/icons-svelte-runes/icons/x';
  import { tabTitle, type SourceTab } from '$lib/tabs';

  let { tabs, selected, onOpen, onClose }: {
    tabs: SourceTab[]; selected: string;
    onOpen: () => void; onClose: (id: string) => Promise<void>;
  } = $props();
  let strip = $state<HTMLDivElement | null>(null);
  function revealSelected() {
    strip?.querySelector('[aria-selected="true"]')?.parentElement?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  onMount(() => {
    const resize = new ResizeObserver(revealSelected);
    if (strip) resize.observe(strip);
    return () => resize.disconnect();
  });
  async function focusSelected() {
    await tick();
    const button = strip?.querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]');
    button?.focus(); revealSelected();
  }
  async function close(id: string) {
    const restoreFocus = strip?.contains(document.activeElement);
    await onClose(id);
    if (restoreFocus && (!document.activeElement || document.activeElement === document.body || strip?.contains(document.activeElement))) await focusSelected();
  }
  $effect(() => {
    selected;
    void tick().then(revealSelected);
  });
</script>

<div data-layout="row grow">
  <Tabs.List bind:ref={strip} aria-label="Log sources" class="source-strip">
    {#each tabs as tab (tab.id)}
      <div role="presentation" data-layout="row" class="source-tab">
        <Tabs.Trigger value={tab.id} data-combo="block" title={tabTitle(tab)}
          onkeydown={event => { if (event.key === 'Delete') { event.preventDefault(); void close(tab.id); } }}>
          {#if tab.id !== 'stdin'}
            <span aria-hidden="true" title={tab.pending ?? tab.info?.state ?? 'Not started'} class="state"
              class:failed={tab.error || tab.info?.state === 'failed'}
              class:running={tab.pending || ['starting', 'running', 'stopping'].includes(tab.info?.state ?? '')}></span>
          {/if}
          <code class="truncate">{tabTitle(tab)}</code>
        </Tabs.Trigger>
        {#if tab.id !== 'stdin'}
          <Button variant="inline" backdrop aria-label={`Close ${tabTitle(tab)}`} title="Close tab and discard output"
            disabled={!!tab.pending} onclick={() => void close(tab.id)}>
            {#snippet icon()}<X />{/snippet}
          </Button>
        {/if}
      </div>
    {/each}
  </Tabs.List>
  <Button variant="ghost" aria-label="New command tab" title="New command tab" onclick={onOpen}>
    {#snippet icon()}<Plus />{/snippet}
  </Button>
</div>

<style>
  :global(.source-strip) { min-width: 0; overflow-x: auto; overflow-y: hidden; }
  .source-tab { flex: none; max-width: 16rem; padding-inline-end: var(--space-row-inline); }
  .source-tab :global([role="tab"]) { min-width: 0; }
  .state { width: var(--space-content-gap); aspect-ratio: 1; background: var(--color-icon-muted); border-radius: var(--radius-pill); }
  .running { background: var(--color-icon-success); }
  .failed { background: var(--color-icon-danger); }
</style>
