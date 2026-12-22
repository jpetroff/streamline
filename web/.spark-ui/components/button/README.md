# Button

Trigger an action. Set the button type in forms and give icon-only buttons an accessible name via parts.button.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
</script>

<Button type="submit">Save</Button>
```

The native button wraps the label and optional icons and shortcut.

Registry item: `button-svelte`. See `guide installation` if missing.
