# Toast / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { Toast, Toaster, createToaster } from '$lib/components/ui/toast'

  const toaster = createToaster({ placement: 'bottom-end' })
</script>

{#snippet title()}Message archived{/snippet}
{#snippet description()}1 conversation moved to Archive.{/snippet}

<Button
  onclick={() =>
    toaster.create({ title, description, action: { label: 'Undo', onClick: () => console.log('undo') } })}
>
  Archive
</Button>
<Toaster {toaster} label="Notifications">
  {#snippet children(toast)}
    <Toast.Root data-combo="block">
      <div data-combo="mid multiline">
        <Toast.Title>{@render toast().title?.()}</Toast.Title>
        <Toast.Description>{@render toast().description?.()}</Toast.Description>
      </div>
      <div data-combo="trailing">
        {#if toast().action}
          <Toast.ActionTrigger>
            {#snippet asChild(props)}<Button variant="secondary" {...props()}>{toast().action?.label}</Button>{/snippet}
          </Toast.ActionTrigger>
        {/if}
        <Toast.CloseTrigger aria-label="Dismiss">
          {#snippet asChild(props)}
            <Button variant="ghost" {...props()}>{#snippet icon()}✕{/snippet}</Button>
          {/snippet}
        </Toast.CloseTrigger>
      </div>
    </Toast.Root>
  {/snippet}
</Toaster>
```
