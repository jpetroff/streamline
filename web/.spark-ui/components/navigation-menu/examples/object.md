# NavigationMenu / object

Use the assembled component.

```svelte
<script lang="ts">
  import { NavigationMenu } from '$lib/components/ui/navigation-menu'

  const sitemap = [
    { value: 'home', label: 'Home', href: '#home' },
    {
      value: 'company',
      label: 'Company',
      links: [
        { href: '#about', label: 'About' },
        { href: '#careers', label: 'Careers', description: '4 open roles' },
      ],
    },
    { value: 'contact', label: 'Contact', href: '#contact' },
  ]
</script>

<NavigationMenu
  label="Site"
  items={sitemap}
  parts={{
    root: { orientation: 'vertical', onValueChange: ({ value }) => console.log(value) },
    link: { class: 'site-link' },
  }}
/>
```
