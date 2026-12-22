# Popover

Open contextual content from a trigger. Provide a title and keep dismissal and focus behavior intact.

```svelte
<script lang="ts">
  import { Popover } from '$lib/components/ui/popover'
</script>

<Popover>{#snippet title()}Help{/snippet}{#snippet trigger()}Hints{/snippet}Press ? for shortcuts.</Popover>
```

The trigger anchors titled content with a close action.

Registry item: `popover-svelte`. See `guide installation` if missing.
