# Checkbox / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Checkbox } from '$lib/components/ui/checkbox'
</script>

<Checkbox>
  I agree to the <a href="#terms">terms of service</a>
  {#snippet indicator()}✔{/snippet}
  {#snippet indeterminateIndicator()}➖{/snippet}
</Checkbox>
```
