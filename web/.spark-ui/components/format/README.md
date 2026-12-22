# Format

Display localized numbers, currency, byte sizes or relative time. Set the surrounding locale for consistent formatting.

```svelte
<script lang="ts">
  import { Format } from '$lib/components/ui/format'
</script>

<Format value={1234.5} style="currency" currency="EUR" />
```

value is the number to format. Pass Intl.NumberFormat options such as style and currency.

Registry item: `format-svelte`. See `guide installation` if missing.
