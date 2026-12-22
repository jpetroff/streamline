<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { Dialog } from '$lib/components/ui/dialog';
  import { Field } from '$lib/components/ui/field';
  import { Fieldset } from '$lib/components/ui/fieldset';
  import { Input, NativeSelect, Textarea } from '$lib/components/ui/input';
  import { Portal } from '$lib/components/ui/portal';
  import Settings from '@tabler/icons-svelte-runes/icons/settings';
  import { registerCommand, registerOverlay } from '$lib/keyboard-context';
  import { HTTPConfigurationAPI, draftFromConfiguration, parseConfigurationDraft, issueText, type Configuration, type ConfigurationDraft, type ConfigurationEntry, type ConfigurationIssue, type ConfigurationListing } from '$lib/configurations';
  import { TransportError } from '$lib/transport/api';

  let { capture, onLoad }: { capture: () => Configuration; onLoad: (id: string) => Promise<void> } = $props();
  const api = new HTTPConfigurationAPI();
  let open = $state(false);
  let scope = $state<HTMLElement | null>(null);
  let nameInput = $state<HTMLInputElement | null>(null);
  let listing = $state<ConfigurationListing>();
  let draft = $state<ConfigurationDraft>();
  let editingID = $state<string>();
  let baseline = $state('');
  let busy = $state(false);
  let refreshing = $state(false);
  let error = $state('');
  let status = $state('');
  let serverIssues = $state<ConfigurationIssue[]>([]);
  let rejectedDraft = $state('');
  let discardAction = $state<(() => void) | undefined>();
  const dirty = $derived(!!draft && JSON.stringify(draft) !== baseline);
  const parsed = $derived(draft ? parseConfigurationDraft(draft) : undefined);
  const visibleIssues = $derived([...(parsed?.errors ?? []), ...(JSON.stringify(draft) === rejectedDraft ? serverIssues : [])]);

  function guarded(action: () => void) {
    if (busy) return;
    if (dirty) { discardAction = action; return; }
    action();
  }
  function changeOpen(value: boolean) {
    if (value) { open = true; void refresh(); }
    else guarded(() => { open = false; draft = undefined; discardAction = undefined; });
  }
  registerOverlay({ open: () => open, modal: true, contains: target => !!scope?.contains(target as Node), close: () => changeOpen(false) });
  registerCommand({ id: 'configurations.save', label: 'Save configuration', bindings: ['Mod+Enter'], scope: () => scope ?? undefined, allowInInput: true, handler: save });
  async function refresh() {
    if (refreshing) return;
    refreshing = true; error = '';
    try { listing = await api.list(); listing.entries.sort((a, b) => a.document.name.localeCompare(b.document.name) || a.id.localeCompare(b.id)); }
    catch (err) { showError(err); }
    finally { refreshing = false; }
  }
  function showError(err: unknown) {
    error = err instanceof Error ? err.message : String(err);
    serverIssues = err instanceof TransportError ? err.configurationErrors ?? [] : [];
    rejectedDraft = JSON.stringify(draft);
  }
  function setDraft(doc: Configuration, id?: string) {
    draft = draftFromConfiguration(doc); editingID = id;
    baseline = id ? JSON.stringify(draft) : '';
    error = ''; status = ''; serverIssues = []; discardAction = undefined;
  }
  function newEntry() {
    guarded(() => { try { setDraft(capture()); } catch (err) { showError(err); } });
  }
  async function edit(entry: ConfigurationEntry, clone: boolean) {
    busy = true; error = ''; status = '';
    try {
      const current = await api.get(entry.id);
      setDraft({ ...current.document, name: current.document.name + (clone ? ' copy' : '') }, clone ? undefined : current.id);
    } catch (err) { showError(err); }
    finally { busy = false; }
  }
  async function load(entry: ConfigurationEntry) {
    busy = true; error = ''; status = '';
    try {
      await onLoad(entry.id);
      draft = undefined; open = false; discardAction = undefined;
    } catch (err) { showError(err); }
    finally { busy = false; }
  }
  async function remove(entry: ConfigurationEntry) {
    if (busy) return;
    busy = true; error = ''; status = '';
    try {
      await api.remove(entry.id);
      if (editingID === entry.id) { draft = undefined; editingID = undefined; baseline = ''; }
      discardAction = undefined;
      status = 'Configuration deleted.';
      await refresh();
    } catch (err) { showError(err); }
    finally { busy = false; }
  }
  async function save() {
    if (busy || !parsed?.document) return;
    busy = true; error = ''; status = ''; serverIssues = [];
    try {
      const entry = await api.save(parsed.document, editingID);
      setDraft(entry.document, entry.id);
      status = 'Configuration saved.';
      await refresh();
    } catch (err) { showError(err); }
    finally { busy = false; }
  }
</script>

<Dialog.Root bind:open={() => open, changeOpen} lazyMount unmountOnExit>
  <Dialog.Trigger>
    {#snippet asChild(props)}
      <Button {...props()} variant="ghost" aria-label="Saved configurations" title="Saved configurations">
        {#snippet icon()}<Settings />{/snippet}
      </Button>
    {/snippet}
  </Dialog.Trigger>
  <Portal>
    <Dialog.Backdrop />
    <Dialog.Positioner>
      <Dialog.Content bind:ref={scope} class="configuration-dialog">
        <header data-layout="modal-header row between">
          <Dialog.Title>Saved configurations</Dialog.Title>
          <Button variant="ghost" disabled={busy} onclick={() => changeOpen(false)}>Close</Button>
        </header>
        <div data-layout="modal-content column">
          <Dialog.Description>Save applied tab settings for reuse. Load prepares the active tab and command editor; click Run to execute.</Dialog.Description>
          {#if listing}<p class="muted path">{listing.directory}</p>{/if}
          <div data-layout="row wrap">
            <Button disabled={busy} onclick={newEntry}>Save current as new</Button>
            <Button variant="outline" disabled={busy || refreshing} onclick={() => void refresh()}>{refreshing ? 'Refreshing…' : 'Refresh'}</Button>
          </div>
          {#if error}<p role="alert" class="error">{error}</p>{/if}
          {#if status}<p role="status">{status}</p>{/if}
          {#if discardAction}
            <div role="alert" data-layout="column outer" data-spark-layer="2">
              <p>Save your changes or discard them before continuing.</p>
              <div data-layout="row wrap">
                <Button variant="outline" disabled={busy || !parsed?.document} onclick={async () => { const action = discardAction; await save(); if (!dirty) action?.(); }}>Save and continue</Button>
                <Button variant="outline" onclick={() => { const action = discardAction; discardAction = undefined; draft = undefined; action?.(); }}>Discard changes</Button>
                <Button variant="outline" onclick={() => { discardAction = undefined; nameInput?.focus(); }}>Keep editing</Button>
              </div>
            </div>
          {/if}
          <div data-layout="grid start" class="configuration-grid">
            <div data-layout="column" aria-label="Saved configuration list">
              {#if listing?.entries.length === 0}<p class="muted">No saved configurations yet.</p>{/if}
              {#each listing?.entries ?? [] as entry (entry.id)}
                <article data-layout="column outer" data-spark-layer="2" aria-label={entry.document.name}>
                  <p>{entry.document.name}</p>
                  <code class="truncate muted" title={entry.document.command}>{entry.document.command || 'No command'}</code>
                  <div data-layout="row wrap">
                    <Button variant="outline" disabled={busy} onclick={() => guarded(() => { void load(entry); })}>Load</Button>
                    <Button variant="outline" disabled={busy} onclick={() => guarded(() => { void edit(entry, false); })}>Edit</Button>
                    <Button variant="outline" disabled={busy} onclick={() => guarded(() => { void edit(entry, true); })}>Clone and edit</Button>
                    <Button variant="outline" disabled={busy || refreshing} onclick={() => guarded(() => { void remove(entry); })}>Delete</Button>
                  </div>
                </article>
              {/each}
              {#each listing?.errors ?? [] as item}
                <div role="alert" class="alert" data-layout="outer">
                  <p>{item.file}: {item.message}</p>
                  {#each item.issues ?? [] as issue}<p>{issueText(issue)}</p>{/each}
                  <p>Correct this file in the configuration folder, then Refresh.</p>
                </div>
              {/each}
            </div>
            {#if draft}
              <form aria-label="Configuration editor" onsubmit={event => { event.preventDefault(); void save(); }}>
                <Fieldset.Root disabled={busy} data-layout="column">
                  <div data-layout="row wrap">
                    <Field parts={{ root: { 'data-layout': 'grow' } }}>
                      {#snippet label()}Name{/snippet}
                      <Input bind:ref={nameInput} bind:value={draft.name} />
                    </Field>
                    <Field>
                      {#snippet label()}Output mode{/snippet}
                      <NativeSelect bind:value={draft.mode}>
                        <option value="auto">Auto</option><option value="text">Text</option><option value="json-document">JSON document</option>
                      </NativeSelect>
                    </Field>
                  </div>
                  {#if draft.mode === 'json-document'}<p class="muted">Rows appear after the complete JSON input is validated at EOF.</p>{/if}
                  <Field>
                    {#snippet label()}Command{/snippet}
                    <Textarea rows={3} bind:value={draft.command} spellcheck={false} />
                  </Field>
                  <Field>
                    {#snippet label()}Column setup (JSON){/snippet}
                    <Textarea rows={7} bind:value={draft.columns} spellcheck={false} />
                    {#snippet helperText()}Example: <code>{'[{"path":"message","dateFormat":"original","width":400}]'}</code>. Width is optional, in pixels (minimum 144).{/snippet}
                  </Field>
                  <Field>
                    {#snippet label()}Filters and search (JSON){/snippet}
                    <Textarea rows={9} bind:value={draft.filters} spellcheck={false} />
                    {#snippet helperText()}Example: <code>{'{"filter":[],"search":{"text":"","mode":"plain","operator":"or"}}'}</code>{/snippet}
                  </Field>
                  <div aria-live="polite" data-layout="column">
                    {#each visibleIssues as issue}<p class="error">{issue.field}: {issueText(issue)}</p>{/each}
                    {#each parsed?.warnings ?? [] as issue}<p class="muted">Browser regex check: {issueText(issue)} Go validates support on Save.</p>{/each}
                  </div>
                  <div data-layout="row">
                    <Button data-layout="push" variant="outline" onclick={() => guarded(() => { draft = undefined; })}>Cancel</Button>
                    <Button type="submit" disabled={!parsed?.document}>{busy ? 'Saving…' : 'Save'}</Button>
                  </div>
                </Fieldset.Root>
              </form>
            {:else}<p class="muted">Save the current tab, or edit or clone a saved entry.</p>{/if}
          </div>
        </div>
      </Dialog.Content>
    </Dialog.Positioner>
  </Portal>
</Dialog.Root>

<style>
  :global(.configuration-dialog) { inline-size: min(64rem, 100%); max-block-size: 92vh; overflow: auto; }
  .path { font-family: var(--font-family-mono); overflow-wrap: anywhere; }
  .configuration-grid > * { min-width: 0; }
  @media (min-width: 48rem) {
    .configuration-grid { grid-template-columns: minmax(14rem, 1fr) minmax(0, 2fr); }
  }
</style>
