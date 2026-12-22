# Tour / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { Tour, useTour } from '$lib/components/ui/tour'

  const tour = useTour({
    steps: [
      {
        id: 'intro',
        type: 'dialog',
        title: 'What’s new',
        description: 'Dark mode is here.',
        actions: [{ label: 'Got it', action: 'dismiss' }],
      },
    ],
  })
</script>

<Button parts={{ button: { onclick: () => tour().start() } }}>What’s new</Button>
<Tour {tour}>
  {#snippet closeIcon()}✕{/snippet}
</Tour>
```
