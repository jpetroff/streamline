# Combobox / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Combobox } from '$lib/components/ui/combobox'
  import { Field } from '$lib/components/ui/field'
</script>

{#snippet atom()}⚛{/snippet}
{#snippet flame()}🔥{/snippet}

<Field>
  {#snippet label()}Framework <small>(required)</small>{/snippet}
  <Combobox
    items={[
      { value: 'react', label: 'React', icon: atom, description: 'UI library' },
      { value: 'svelte', label: 'Svelte', icon: flame, description: 'Compiler' },
    ]}
  >
    {#snippet emptyText()}No match. <a href="#request">Request a framework</a>{/snippet}
    {#snippet clearIcon()}✕{/snippet}
    {#snippet indicator()}⇅{/snippet}
    {#snippet itemIndicator()}✔{/snippet}
  </Combobox>
</Field>
```
