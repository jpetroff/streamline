# AngleSlider / slots

Supply custom content.

```svelte
<script lang="ts">
  import { AngleSlider } from '$lib/components/ui/angle-slider'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}
    <span aria-hidden="true">🌬</span> Wind <small>(degrees from north)</small>
  {/snippet}
  <AngleSlider />
</Field>
```
