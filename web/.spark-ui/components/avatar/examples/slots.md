# Avatar / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Avatar } from '$lib/components/ui/avatar'
</script>

<Avatar name="Build bot">
  {#snippet fallback()}<span aria-hidden="true">🤖</span>{/snippet}
</Avatar>
```
