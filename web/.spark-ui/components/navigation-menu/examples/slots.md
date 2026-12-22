# NavigationMenu / slots

Supply custom content.

```svelte
<script lang="ts">
  import { NavigationMenu } from '$lib/components/ui/navigation-menu'
</script>

{#snippet book()}📖{/snippet}
{#snippet blocks()}🧩{/snippet}
{#snippet palette()}🎨{/snippet}

<NavigationMenu
  label="Main"
  items={[
    {
      value: 'docs',
      label: 'Docs',
      links: [
        { href: '#start', label: 'Getting started', icon: book, description: 'Install and set up' },
        { href: '#components', label: 'Components', icon: blocks, current: true },
        { href: '#themes', label: 'Themes', icon: palette, description: 'Tokens and styles' },
      ],
    },
    { value: 'blog', label: 'Blog', href: '#blog' },
  ]}
>
  {#snippet indicator()}⌄{/snippet}
</NavigationMenu>
```
