# Skeleton

Reserve space while content loads. Match the loaded layout and announce loading on the containing region.

```svelte
<script lang="ts">
  import { Skeleton } from '$lib/components/ui/skeleton'
</script>

<Skeleton count={3} label="Loading results" />
```

The rows share a single loading announcement.

Registry item: `skeleton-svelte`. See `guide installation` if missing.
