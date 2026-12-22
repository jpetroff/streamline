# Avatar / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Avatar } from '$lib/components/ui/avatar'

  const portrait = '/avatars/ada.png'
</script>

<div style="display: flex; gap: 0.75rem">
  <Avatar.Root>
    <Avatar.Fallback>AL</Avatar.Fallback>
    <Avatar.Image src={portrait} alt="Ada Lovelace" />
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Fallback><span role="img" aria-label="Unknown user">👤</span></Avatar.Fallback>
  </Avatar.Root>
</div>
```
