# Dialog

Request a decision in a modal. Supply a title, an accessible close action and a trigger that can regain focus.

```svelte
<script lang="ts">
  import { Dialog } from '$lib/components/ui/dialog'
</script>

<Dialog trigger="Edit">
  {#snippet title()}Edit profile{/snippet}
  Update your details.
</Dialog>
```

Includes backdrop, positioner, titled content and a close button.

Registry item: `dialog-svelte`. See `guide installation` if missing.
