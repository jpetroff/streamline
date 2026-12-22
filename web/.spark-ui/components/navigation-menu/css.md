# NavigationMenu CSS

For one instance pass `parts={{ link: { class: 'custom-navigation-menu' } }}` on `NavigationMenu`.

Selector hooks include `[data-scope='navigation-menu']`, `[data-part='list']`, `[data-part='item']`, `[data-part='content']`, `[data-part='viewport']`, `[data-part='viewport-positioner']`, `[data-part='indicator']`, `[data-part='root']`, `[data-part='trigger']`, `[data-part='link']`.

Match existing states such as `[data-orientation='vertical']`, `[data-state='open']`. Let the component manage the attributes.

Theme rules reference `--color-text-primary`, `--space-list-inset`, `--duration-interaction`, `--ease-interaction`, `--font-weight-label`, `--space-unit`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `position`, `inset-block-start`, `inset-inline-start`, `box-sizing`, `max-inline-size` for this component.
