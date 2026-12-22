# Toast / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { Toast, createToaster } from '$lib/components/ui/toast'

  const toaster = createToaster({ placement: 'bottom-end' })
</script>

<!-- Toast content slots are filled per notification: title and description are snippets. -->
{#snippet title()}<span aria-hidden="true">✅</span> Deployed{/snippet}
{#snippet description()}<code>main@4f2a9c</code> is live. <a href="#logs">View logs</a>{/snippet}

<Button parts={{ button: { onclick: () => toaster.create({ title, description, type: 'success' }) } }}>
  Deploy
</Button>
<Toast {toaster} />
```
