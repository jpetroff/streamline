# Tour / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { Tour, useTour } from '$lib/components/ui/tour'

  const tour = useTour({
    steps: [
      { id: 'a', type: 'dialog', title: 'Step one', description: 'Plain data drives the tour.', actions: [{ label: 'Next', action: 'next' }] },
      { id: 'b', type: 'dialog', title: 'Step two', description: 'Steps are just objects.', actions: [{ label: 'Finish', action: 'dismiss' }] },
    ],
    onStatusChange: ({ status }) => console.log(status),
  })
</script>

<Button parts={{ button: { onclick: () => tour().start() } }}>Start</Button>
<Tour
  {tour}
  closeLabel="Skip tour"
  parts={{
    content: { class: 'onboarding-card' },
    progressText: { class: 'onboarding-progress' },
  }}
/>
```
