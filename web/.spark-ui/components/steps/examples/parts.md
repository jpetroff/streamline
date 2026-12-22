# Steps / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { Steps } from '$lib/components/ui/steps'

  const steps = ['Cart', 'Shipping', 'Payment']
</script>

<Steps.Root count={steps.length} defaultStep={1}>
  <Steps.List>
    {#each steps as title, index (title)}
      <Steps.Item {index}>
        <Steps.Trigger>
          <Steps.Indicator>
            <Steps.ItemContext>
              {#snippet render(item)}
                {#if item().completed}<span aria-label="Done">✓</span>{:else}{index + 1}{/if}
              {/snippet}
            </Steps.ItemContext>
          </Steps.Indicator>
          {title}
        </Steps.Trigger>
        {#if index < steps.length - 1}<Steps.Separator />{/if}
      </Steps.Item>
    {/each}
  </Steps.List>
  {#each steps as title, index (title)}
    <Steps.Content {index}><h4>{title}</h4></Steps.Content>
  {/each}
  <Steps.CompletedContent>Order placed 🎉</Steps.CompletedContent>
  <footer style="display: flex; justify-content: space-between">
    <Steps.PrevTrigger>
      {#snippet asChild(props)}<Button variant="ghost" {...props()}>Back</Button>{/snippet}
    </Steps.PrevTrigger>
    <Steps.NextTrigger>
      {#snippet asChild(props)}<Button {...props()}>Continue</Button>{/snippet}
    </Steps.NextTrigger>
  </footer>
</Steps.Root>
```
