# ClientOnly

Defer browser-dependent children until mount. Provide a fallback to keep the layout stable during hydration.

```svelte
<script lang="ts">
  import { ClientOnly } from '$lib/components/ui/client-only'
</script>

<ClientOnly><p>Ready to use browser features.</p></ClientOnly>
```

children render after mount. fallback fills the initial render.

Registry item: `client-only-svelte`. See `guide installation` if missing.
