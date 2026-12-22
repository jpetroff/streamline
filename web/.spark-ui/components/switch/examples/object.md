# Switch / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Switch } from '$lib/components/ui/switch'
</script>

{#snippet text()}Email notifications{/snippet}

<Switch
  children={text}
  parts={{
    root: {
      name: 'notifications',
      defaultChecked: true,
      onCheckedChange: ({ checked }) => console.log(checked),
    },
    control: { class: 'notification-toggle' },
  }}
/>
```
