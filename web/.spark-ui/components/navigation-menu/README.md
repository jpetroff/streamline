# NavigationMenu

Organize navigation links into groups. Label the navigation landmark and preserve real link destinations.

```svelte
<script lang="ts">
  import { NavigationMenu } from '$lib/components/ui/navigation-menu'
</script>

<NavigationMenu label="Main" items={[{ value: 'docs', label: 'Docs', href: '/docs' }]} />
```

Items can be direct links or groups of links.

Registry item: `navigation-menu-svelte`. See `guide installation` if missing.
