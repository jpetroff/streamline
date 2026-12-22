# Button / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'

  const actions = [
    { label: 'Save', variant: 'default', type: 'submit' },
    { label: 'Preview', variant: 'outline', type: 'button' },
    { label: 'Discard', variant: 'ghost', type: 'reset' },
  ] as const
</script>

<div style="display: flex; gap: 0.5rem">
  {#each actions as { label, ...button } (label)}
    <Button parts={{ button: { ...button, size: 'sm', onclick: () => console.log(label) } }}>
      {label}
    </Button>
  {/each}
</div>
```
