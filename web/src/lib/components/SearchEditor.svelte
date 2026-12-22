<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { Textarea } from '$lib/components/ui/input';
  import { ToggleGroup } from '$lib/components/ui/toggle-group';
  import { Tooltip } from '$lib/components/ui/tooltip';
  import { Portal } from '$lib/components/ui/portal';
  import { registerCommand } from '$lib/keyboard-context';
  import { untrack } from 'svelte';
  import { EMPTY_SEARCH, normalizeSearchText, searchesEqual, validateSearch, visibleServerErrors, type SearchRejection } from '$lib/search';
  import type { APIErrorBody, SearchSpec } from '$lib/transport/types';

  let { applied = EMPTY_SEARCH, pending = false, onApply }: {
    applied?: SearchSpec;
    pending?: boolean;
    onApply: (search: SearchSpec) => Promise<APIErrorBody | undefined>;
  } = $props();

  let draft = $state<SearchSpec>(untrack(() => ({ ...applied })));
  let rejection = $state<SearchRejection>();
  let requesting = $state(false);
  let gutter = $state<HTMLDivElement>();
  let textarea = $state<HTMLTextAreaElement | null>(null);
  let submission = 0;
  const frontendErrors = $derived(validateSearch(draft));
  const errors = $derived([...visibleServerErrors(draft, rejection), ...frontendErrors]);
  const errorsByLine = $derived(new Map(errors.map(error => [error.line, error])));
  const lineCount = $derived(normalizeSearchText(draft.text).split('\n').length);
  const canApply = $derived(errors.length === 0 && !requesting && !searchesEqual(draft, applied));

  // Once an expression is edited, discard its server error permanently rather
  // than reviving it if the user later types the old text again.
  $effect(() => {
    const previous = rejection;
    if (!previous) return;
    const remaining = visibleServerErrors(draft, previous);
    if (remaining.length !== previous.errors.length) rejection = { ...previous, errors: remaining };
  });

  async function apply() {
    const confirmed = { ...draft, text: normalizeSearchText(draft.text) };
    if (!canApply || validateSearch(confirmed).length !== 0) return;
    const currentSubmission = ++submission;
    requesting = true;
    rejection = undefined;
    try {
      const error = await onApply(confirmed);
      // Responses belong to the confirmed draft, never to edits made in flight.
      if (currentSubmission === submission && searchesEqual(draft, confirmed) && error?.lineErrors) {
        rejection = { search: confirmed, errors: error.lineErrors };
      }
    } finally {
      if (currentSubmission === submission) requesting = false;
    }
  }

  let scope: HTMLElement;
  const keyboard = registerCommand({ id: 'search.focus', label: 'Focus search', bindings: ['Mod+F'], allowInInput: true, changesFocus: true,
    handler: () => { if (textarea && document.activeElement !== textarea) { textarea.focus(); textarea.select(); } } });
  registerCommand({ id: 'search.apply', label: 'Apply search', bindings: ['Mod+Enter'], scope: () => scope, allowInInput: true, handler: apply });

  function syncGutter() {
    if (gutter && textarea) gutter.scrollTop = textarea.scrollTop;
  }
</script>

<section bind:this={scope} data-layout="wide column" data-spark-layer="1" class="toolbar" aria-label="General search">
  <div data-layout="row wrap">
    <label for="general-search">Search</label>
    <ToggleGroup label="Search mode" items={[{ value: 'plain', label: 'Plain' }, { value: 'regexp', label: 'Regexp' }]}
      parts={{ root: { value: [draft.mode], deselectable: false, onValueChange: ({ value }) => { draft.mode = value[0] as SearchSpec['mode']; } } }} />
    <ToggleGroup label="Combine search lines" items={[{ value: 'or', label: 'OR' }, { value: 'and', label: 'AND' }]}
      parts={{ root: { value: [draft.operator], deselectable: false, onValueChange: ({ value }) => { draft.operator = value[0] as SearchSpec['operator']; } } }} />
    <span class="muted">Ignore case · {draft.operator === 'or' ? 'Any line' : 'All lines in one entry'}</span>
    <Button data-layout="push" onclick={() => void apply()} disabled={!canApply}
      aria-keyshortcuts={keyboard.aria('Mod+Enter')} title={keyboard.label('Mod+Enter')}
    >{requesting || pending ? 'Applying…' : 'Apply'}</Button>
  </div>

  <Textarea id="general-search" bind:ref={textarea} bind:value={draft.text} rows={4}
    aria-keyshortcuts={keyboard.aria('Mod+F')} title={`Search (${keyboard.label('Mod+F')})`} onscroll={syncGutter}
    wrap="off" spellcheck={false} autocapitalize="off" aria-invalid={errors.length > 0}
    aria-describedby="search-help search-validation" parts={{ startSlot: { class: 'line-numbers' } }}
    placeholder={draft.mode === 'plain' ? 'timeout\nconnection refused' : 'timeout|refused\nstatus=[45][0-9]{2}'}>
    {#snippet startSlot()}
      <div bind:this={gutter} class="gutter">
        {#each Array(lineCount) as _, index}
          {@const error = errorsByLine.get(index + 1)}
          <div>
            {#if error}
              <Tooltip.Root openDelay={0} positioning={{ placement: 'right' }}>
                <Tooltip.Trigger onfocus={() => { if (textarea && gutter) textarea.scrollTop = gutter.scrollTop; }}>
                  {#snippet asChild(props)}
                    <Button.Root variant="inline" class="error" {...props()} aria-label={`Error on line ${error.line}`}>●</Button.Root>
                  {/snippet}
                </Tooltip.Trigger>
                <Portal>
                  <Tooltip.Positioner><Tooltip.Content>{error.message}</Tooltip.Content></Tooltip.Positioner>
                </Portal>
              </Tooltip.Root>
            {:else}
              <span aria-hidden="true">{index + 1}</span>
            {/if}
          </div>
        {/each}
      </div>
    {/snippet}
  </Textarea>
  <div data-layout="row wrap">
    <p id="search-help" class="muted">One filter per line. {keyboard.label('Mod+Enter')} to apply. Empty search shows all entries allowed by other filters.</p>
    <p id="search-validation" class="error" aria-live="polite">
      {errorsByLine.size > 0 ? `${errorsByLine.size} invalid ${errorsByLine.size === 1 ? 'line' : 'lines'}. Hover or focus a bullet for details.` : ''}
    </p>
  </div>
</section>
