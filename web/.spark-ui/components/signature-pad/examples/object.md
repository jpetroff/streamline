# SignaturePad / object

Use the assembled component.

```svelte
<script lang="ts">
  import { SignaturePad } from '$lib/components/ui/signature-pad'
  import { Field } from '$lib/components/ui/field'
</script>

{#snippet label()}Initials{/snippet}

<Field {label}>
  <SignaturePad
    clearLabel="Clear initials"
    parts={{
      root: {
        drawing: { size: 2, fill: '#1d4ed8' },
        onDrawEnd: ({ paths }) => console.log(paths.length, 'strokes'),
      },
      control: { style: 'block-size: 6rem' },
    }}
  />
</Field>
```
