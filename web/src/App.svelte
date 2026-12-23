<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { Field } from '$lib/components/ui/field';
  import { NativeSelect, Textarea } from '$lib/components/ui/input';
  import { Select } from '$lib/components/ui/select';
  import { Tabs } from '$lib/components/ui/tabs';
  import { onMount, tick } from 'svelte';
  import type { SourceMode } from '$lib/transport/types';
  import { provideKeyboard } from '$lib/keyboard-context';
  import SourceViewer from '$lib/components/SourceViewer.svelte';
  import SourceTabs from '$lib/components/SourceTabs.svelte';
  import ConfigurationSettings from '$lib/components/ConfigurationSettings.svelte';
  import { configurationFromPreferences, HTTPConfigurationAPI } from '$lib/configurations';
  import { HTTPSourceAPI } from '$lib/transport/sources';
  import { TabController, commandPreferences, type TabState } from '$lib/tabs';

  // Icon import
  import { 
    IconTerminal 
  } from '@tabler/icons-svelte';

  const keyboard = provideKeyboard();
  const api = new HTTPSourceAPI();
  const tabs = new TabController(api);
  let tabState = $state.raw<TabState>(tabs.state);
  let activeViewer = $state<ReturnType<typeof SourceViewer>>();
  let commandInput = $state<HTMLTextAreaElement | null>(null);
  let connectionError = $state('');
  const selected = $derived(tabState.tabs.find(tab => tab.id === tabState.selected)!);
  const running = $derived(selected.info && ['starting', 'running', 'stopping'].includes(selected.info.state));

  onMount(() => {
    let alive = true;
    const unsubscribe = tabs.subscribe(next => { tabState = next; });
    const abort = new AbortController();
    const revision = tabs.revision;
    void api.list(abort.signal).then(next => { if (alive && revision === tabs.revision) tabs.receive(next); })
      .catch(err => { if (alive && err.name !== 'AbortError') connectionError = err.message; });
    const events = api.events(next => { if (alive) { tabs.receive(next); connectionError = ''; } }, () => { if (alive) connectionError = 'Reconnecting to log sources…'; });
    const detachKeyboard = keyboard.attach(window);
    return () => { alive = false; unsubscribe(); abort.abort(); events.close(); detachKeyboard(); };
  });

  function selectTab(id: string) {
    if (id && id !== selected.id) tabs.select(id);
  }
  async function openTab() {
    tabs.open();
    await tick(); commandInput?.focus();
  }
  function snapshot() {
    return selected.sourceId && activeViewer ? activeViewer.snapshot() : selected.preferences ?? commandPreferences();
  }
  function run(again = false) {
    void tabs.run(selected.id, snapshot(), again);
  }
  function captureConfiguration() {
    if (selected.pending) throw new Error('Wait for the tab operation to finish.');
    if (selected.id === 'stdin' && !activeViewer) throw new Error('Wait for stdin to connect.');
    return configurationFromPreferences(snapshot(), selected.info?.command ?? selected.command, selected.info?.mode ?? selected.mode);
  }
  async function loadConfiguration(id: string) {
    const tabId = selected.id;
    const sourceId = selected.sourceId;
    const target = activeViewer;
    const requestIntent = tabs.selectionRevision;
    const unchanged = () => tabs.selectionRevision === requestIntent && tabs.get(tabId)?.sourceId === sourceId && !tabs.get(tabId)?.pending;
    if (selected.pending) throw new Error('Wait for the tab operation to finish.');
    const configurationAPI = new HTTPConfigurationAPI();
    const { document: doc } = await configurationAPI.get(id);
    await configurationAPI.validate(doc);
    if (!unchanged()) throw new Error('The active tab changed.');
    const prepared = { spec: { filter: doc.filters.filter, search: doc.filters.search, sort: 'input' as const },
      columns: doc.columns, following: true, rowLines: 1 as const, inheritOnRun: true };
    if (tabId === 'stdin' && doc.command.trim()) {
      const newId = tabs.open();
      tabs.patch(newId, { command: doc.command, mode: doc.mode, preferences: prepared });
      return;
    }
    if (sourceId) {
      if (!target) throw new Error('Wait for the source to connect.');
      await target.applyConfiguration(doc);
      if (!unchanged() || activeViewer !== target) throw new Error('The active tab changed.');
      tabs.patch(tabId, { command: doc.command, mode: doc.mode, preferences: target.snapshot(), error: '' });
    } else {
      tabs.patch(tabId, { command: doc.command, mode: doc.mode, preferences: prepared, error: '' });
    }
  }
</script>

<svelte:head>
  <title>Streamline</title>
  <meta name="description" content="Local streaming log viewer" />
</svelte:head>

<Tabs.Root data-layout="frame" class="fill" value={selected.id}
  onValueChange={({ value }) => selectTab(value)}
  onFocusChange={({ focusedValue }) => selectTab(focusedValue)}
  ids={{ trigger: id => `source-tab-${id}`, content: id => `source-panel-${id}` }}>
  <header data-layout="row" data-spark-layer="1" class="bar" aria-label="Application toolbar">
    <SourceTabs tabs={tabState.tabs} selected={tabState.selected} onOpen={() => void openTab()} onClose={id => tabs.close(id)} />
    <ConfigurationSettings capture={captureConfiguration} onLoad={loadConfiguration} />
  </header>
  <Tabs.Content value={selected.id} data-layout="frame grow" class="source-panel">
    <!-- <div role="group" aria-label="Source controls" data-layout="wide row" class="bar">
      <label for="input-source" class="muted">Input source</label>
      <NativeSelect id="input-source" value={selected.id === 'stdin' ? 'stdin' : 'command'}
        disabled={selected.id === 'stdin' || !!selected.pending} parts={{ control: { class: 'source-select' } }}>
        {#if selected.id === 'stdin'}<option value="stdin">stdin</option>{:else}<option value="command">command</option><option value="file" disabled>file</option>{/if}
      </NativeSelect>
    </div> -->
    {#if selected.id !== 'stdin'}
      <form data-layout="wide column" data-spark-layer="0" class="bar" data-block="terminal" aria-label="Run command" onsubmit={event => { event.preventDefault(); run(); }}>
        <Textarea id="command-input" aria-label="Command" bind:ref={commandInput} value={selected.command}
          oninput={event => tabs.patch(selected.id, { command: event.currentTarget.value })}
          rows={2} placeholder="ssh -o BatchMode=yes host 'journalctl -f -o json --no-pager'" spellcheck={false}
          parts={{ control: { class: 'command-editor', 'data-variant': 'borderless' } }} />
        <div data-layout="row">
          <Button type="submit" disabled={!!selected.pending || !selected.command.trim()}>
            {selected.pending === 'run' ? 'Starting…' : 'Run'}
            <kbd>⌘+Enter</kbd>
          </Button>
          <!-- <Select value={selected.mode} onchange={event => tabs.patch(selected.id, { mode: event.currentTarget.value as SourceMode })}>
            <option value="auto">Auto</option><option value="text">Text</option><option value="json-document">JSON document</option>
          </Select> -->
          <Select 
            value={selected.mode}
            parts={{ trigger: { 'data-variant': 'borderless' } }}
            onchange={event => tabs.patch(selected.id, { mode: event.currentTarget.value as SourceMode })}
            items={[
              { value: 'auto', label: 'Auto'},
              { value: 'text', label: 'Text'},
              { value: 'json-document', label: 'JSON document'}
            ]}
          >
            {#snippet indicator()}<span class='monospace-select-indicator'>▼</span>{/snippet}
          </Select>
          <p class="muted">&nbsp;{selected.mode === 'auto' ? 'Auto detects structured logs; plain output appears when the command ends. Choose Text to view every line live.' : selected.mode === 'json-document' ? 'JSON document displays one row per object after the complete input is validated at EOF.' : 'Text displays each output line immediately.'}</p>
        </div>
      </form>
    {/if}
    {#if selected.info?.kind === 'command'}
      <div data-layout="wide row" class="bar" data-spark-layer="1" aria-label="Command controls">
        <IconTerminal stroke={2} data-role="standalone-icon" />
        <code data-layout="grow" class="truncate" title={selected.info.command}>{selected.info.command}</code>
        <span role="status">{selected.info.state}{selected.info.exitCode !== undefined && selected.info.exitCode >= 0 ? ` · exit ${selected.info.exitCode}` : ''}</span>
        {#if running}<Button variant="outline" disabled={!!selected.pending || selected.info.state === 'stopping'} onclick={() => void tabs.stop(selected.id)}>Stop</Button>{/if}
        <Button variant="outline" disabled={!!selected.pending} onclick={() => run(true)}>Run again</Button>
      </div>
    {/if}
    {#if selected.error || connectionError}<div role="alert" data-layout="wide" class="alert">{selected.error || connectionError}</div>{/if}
    {#key `${selected.id}:${selected.sourceId ?? ''}`}
      {@const id = selected.id}
      {@const sourceId = selected.sourceId}
      {#if sourceId}
        <SourceViewer bind:this={activeViewer} {sourceId} info={selected.info} preferences={selected.preferences} onSave={saved => tabs.save(id, sourceId, saved)} />
      {:else}
        <div data-layout="grow" class="empty" role="status">
          {selected.pending === 'run' ? 'Starting command…' : 'Enter a command and click Run to view its output.'}
        </div>
      {/if}
    {/key}
  </Tabs.Content>
</Tabs.Root>

<style>
  :global(.source-panel) { padding: 0; }
  :global(.source-select) { inline-size: 9rem; }
  /* :global(.command-editor) { flex: 1 1 16rem; } */
</style>
