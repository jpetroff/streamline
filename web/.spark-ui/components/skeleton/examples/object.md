# Skeleton / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Skeleton } from '$lib/components/ui/skeleton'
</script>

<Skeleton count={3} label="Loading results" parts={{ item: { class: 'result-row', width: '60%' } }} />
```
