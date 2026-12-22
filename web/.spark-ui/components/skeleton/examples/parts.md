# Skeleton / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Skeleton } from '$lib/components/ui/skeleton'
</script>

<Skeleton.Root label="Loading profile" style="display: flex; gap: 12px">
  <Skeleton.Icon round size={40} />
  <span style="flex: 1">
    <Skeleton.Bar width={45} />
    <Skeleton.Bar width={70} />
  </span>
</Skeleton.Root>
```
