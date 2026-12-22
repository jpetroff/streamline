# Avatar

Show a profile image with a name-based fallback. Supply a meaningful name even when an image is available.

```svelte
<script lang="ts">
  import { Avatar } from '$lib/components/ui/avatar'
</script>

<Avatar name="Ada Lovelace" src="/ada.png" />
```

The fallback uses the supplied name.

Registry item: `avatar-svelte`. See `guide installation` if missing.
