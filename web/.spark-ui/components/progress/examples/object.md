# Progress / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Progress } from '$lib/components/ui/progress'
</script>

{#snippet label()}Storage used{/snippet}

<Progress
  {label}
  type="circular"
  parts={{
    root: {
      value: 7.5,
      max: 10,
      formatOptions: { style: 'unit', unit: 'gigabyte', maximumFractionDigits: 1 },
    },
    circleRange: { class: 'storage-range' },
  }}
/>
```
