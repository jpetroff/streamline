# Steps / object

Use the assembled component.

```svelte
<script lang="ts">
  import { Steps } from '$lib/components/ui/steps'
</script>

{#snippet upload()}Choose a CSV file.{/snippet}
{#snippet map()}Match columns to fields.{/snippet}
{#snippet review()}Review and confirm.{/snippet}
{#snippet completed()}Import finished.{/snippet}

<Steps
  items={[
    { title: 'Upload', content: upload },
    { title: 'Map columns', content: map },
    { title: 'Import', content: review },
  ]}
  {completed}
  parts={{
    root: { orientation: 'vertical', linear: true, onStepChange: ({ step }) => console.log(step) },
    indicator: { class: 'step-number' },
  }}
/>
```
