# EnvironmentProvider

Supply the document or shadow root used by descendants. Mount the target before rendering controls that need it.

```svelte
<script lang="ts">
  import { EnvironmentProvider } from '$lib/components/ui/environment'
</script>

<EnvironmentProvider value={() => document}><button type="button">Continue</button></EnvironmentProvider>
```

value accepts a root node or a function returning one. Omit it to use the current document.

Registry item: `environment-svelte`. See `guide installation` if missing.
