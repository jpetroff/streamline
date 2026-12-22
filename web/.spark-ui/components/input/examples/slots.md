# Input / slots

Supply custom content.

```svelte
<script lang="ts">
  import IconMail from '@tabler/icons-svelte-runes/icons/mail'
  import { Button } from '$lib/components/ui/button'
  import { Field } from '$lib/components/ui/field'
  import { Input } from '$lib/components/ui/input'
</script>

<Field>
  {#snippet label()}Email{/snippet}
  <Input type="email" clearable>
    {#snippet startIcon()}<IconMail />{/snippet}
    {#snippet endSlot()}
      <Button parts={{ button: { variant: 'inline' } }}>Verify</Button>
    {/snippet}
  </Input>
</Field>
```
