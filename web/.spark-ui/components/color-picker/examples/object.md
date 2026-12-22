# ColorPicker / object

Use the assembled component.

```svelte
<script lang="ts">
  import { ColorPicker, parseColor } from '$lib/components/ui/color-picker'
  import { Field } from '$lib/components/ui/field'
</script>

{#snippet highlight()}Highlight{/snippet}

<Field label={highlight}>
  <ColorPicker
    showAlpha={false}
    swatches={['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']}
    parts={{
      root: {
        name: 'highlight',
        defaultValue: parseColor('#f59e0b'),
        onValueChangeEnd: ({ valueAsString }) => console.log(valueAsString),
      },
      positioner: { class: 'highlight-popover' },
    }}
  />
</Field>
```
