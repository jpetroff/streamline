# Tour / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { Tour, useTour } from '$lib/components/ui/tour'

  const tour = useTour({
    steps: [
      {
        id: 'welcome',
        type: 'dialog',
        title: 'Welcome',
        description: 'Two quick tips.',
        actions: [{ label: 'Next', action: 'next' }],
      },
      {
        id: 'search',
        type: 'tooltip',
        title: 'Search',
        description: 'Find anything with ⌘K.',
        target: () => document.querySelector<HTMLElement>('#tour-parts-search'),
        actions: [{ label: 'Done', action: 'dismiss' }],
      },
    ],
  })
</script>

<div style="display: flex; gap: 0.5rem">
  <Button parts={{ button: { onclick: () => tour().start() } }}>Start tour</Button>
  <Button parts={{ button: { id: 'tour-parts-search', variant: 'outline' } }}>Search</Button>
</div>
<Tour.Root {tour}>
  <Tour.Backdrop />
  <Tour.Spotlight />
  <Tour.Positioner>
    <Tour.Content>
      <Tour.Arrow>
        <Tour.ArrowTip />
      </Tour.Arrow>
      <header style="display: flex; justify-content: space-between">
        <Tour.ProgressText />
        <Tour.CloseTrigger aria-label="Close tour">✕</Tour.CloseTrigger>
      </header>
      <Tour.Title />
      <Tour.Description />
      <Tour.Control>
        <Tour.Actions>
          {#snippet children(actions)}
            {#each actions() as action (action.label)}<Tour.ActionTrigger {action} />{/each}
          {/snippet}
        </Tour.Actions>
      </Tour.Control>
    </Tour.Content>
  </Tour.Positioner>
</Tour.Root>
```
