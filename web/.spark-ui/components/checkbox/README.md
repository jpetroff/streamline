# Checkbox

Toggle a form choice or represent a mixed selection. Put checked state and onCheckedChange in parts.root.

```svelte
<script lang="ts">
  import { Checkbox } from '$lib/components/ui/checkbox'
</script>

<Checkbox parts={{ root: { name: "updates" } }}>Email updates</Checkbox>
```

The control includes an indicator, label and hidden form input.

Registry item: `checkbox-svelte`. See `guide installation` if missing.
