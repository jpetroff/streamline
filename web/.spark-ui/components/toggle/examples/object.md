# Toggle / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Toggle } from '$lib/components/ui/toggle'
</script>

{#snippet mute()}Mute{/snippet}

<Toggle
  children={mute}
  parts={{
    root: { defaultPressed: true, onPressedChange: (pressed) => console.log(pressed), class: 'mute' },
  }}
/>
```
