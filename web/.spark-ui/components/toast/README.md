# Toast

Announce short-lived status messages. Reuse a toaster instance and keep critical information available elsewhere.

```svelte
<script lang="ts">
  import { Toast, createToaster } from '$lib/components/ui/toast'
  const toaster = createToaster({ placement: 'top' })
</script>

<Toast {toaster} />
```

Mount the region once. Call toaster.create to show a notification.

Registry item: `toast-svelte`. See `guide installation` if missing.
