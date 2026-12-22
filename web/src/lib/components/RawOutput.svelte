<script lang="ts">
  import { tick } from 'svelte';
  import type { ViewerController } from '$lib/transport/viewer-controller';
  import type { ViewerState } from '$lib/transport/viewer-state';

  let { viewer, controller, label = 'stdin', stopped = false }: { viewer: ViewerState; controller: ViewerController; label?: string; stopped?: boolean } = $props();
  let scrollElement = $state<HTMLDivElement>();
  let content = $derived(viewer.raw?.chunks.join('') ?? '');
  let complete = $derived(
    viewer.raw?.totalChunks !== undefined &&
    BigInt(viewer.raw.nextOffset) >= BigInt(viewer.raw.totalChunks),
  );

  $effect(() => {
    const raw = viewer.raw;
    const element = scrollElement;
    const done = complete;
    if (!raw || viewer.error || raw.loading || done || !element) return;
    void tick().then(requestMore);
  });

  function requestMore() {
    const element = scrollElement;
    if (!element || complete || viewer.error || viewer.raw?.loading) return;
    if (element.scrollHeight-element.scrollTop-element.clientHeight < 384) void controller.loadMoreRaw();
  }
</script>

<section data-layout="frame" class="fill" aria-label={`Raw ${label} output`}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (scrollable output must be keyboard-focusable) -->
  <div
    bind:this={scrollElement}
    onscroll={requestMore}
    data-layout="grow" class="scroll"
    role="region"
    aria-label={`Scrollable raw ${label} text`}
    tabindex="0"
  >
    {#if viewer.raw?.totalChunks === '0'}
      <div class="empty fill" role="status">
        {label === 'stdin' ? 'No stdin output.' : stopped ? 'Command stopped without output.' : viewer.session?.inputStatus === 'error' ? 'Command failed without output.' : 'Command completed without output.'}
      </div>
    {:else if content === '' && viewer.raw?.loading}
      <div class="empty fill" role="status">
        Loading raw output…
      </div>
    {:else}
      <pre data-layout="outer">{content}</pre>
      {#if viewer.raw?.loading}
        <div class="muted" data-layout="wide" role="status">Loading more…</div>
      {/if}
    {/if}
  </div>
</section>
