# Collapsible

Show or hide a single region. Keep the trigger accessible while its content is hidden.

```svelte
<script lang="ts">
  import { Collapsible } from '$lib/components/ui/collapsible'
</script>

<Collapsible>{#snippet trigger()}Details{/snippet}Ships tomorrow.</Collapsible>
```

The trigger controls one content region.

Registry item: `collapsible-svelte`. See `guide installation` if missing.
