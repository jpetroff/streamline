# LocaleProvider

Set language and text direction for a subtree. Place it above components that share number and date formatting.

```svelte
<script lang="ts">
  import { LocaleProvider } from '$lib/components/ui/locale'
</script>

<LocaleProvider locale="ar"><p lang="ar" dir="rtl">مرحبا</p></LocaleProvider>
```

locale accepts a BCP 47 language tag. Descendants inherit the locale and direction.

Registry item: `locale-svelte`. See `guide installation` if missing.
