# ToggleGroup / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { ToggleGroup } from '$lib/components/ui/toggle-group'
</script>

<ToggleGroup.Root multiple defaultValue={['bold']} aria-label="Text style">
  <ToggleGroup.Item value="bold" aria-label="Bold" data-combo="block square"><strong>B</strong></ToggleGroup.Item>
  <ToggleGroup.Item value="italic" aria-label="Italic" data-combo="block square"><em>I</em></ToggleGroup.Item>
  <span role="separator" aria-orientation="vertical"></span>
  <ToggleGroup.Item value="underline" aria-label="Underline" data-combo="block square"><u>U</u></ToggleGroup.Item>
</ToggleGroup.Root>
```
