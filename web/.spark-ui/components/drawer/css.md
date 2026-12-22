# Drawer CSS

For one instance pass `parts={{ content: { class: 'custom-drawer' } }}` on `Drawer`.

Selector hooks include `[data-scope='drawer']`, `[data-part='backdrop']`, `[data-part='positioner']`, `[data-part='content']`, `[data-part='grabber']`, `[data-part='trigger']`, `[data-slot='icon']`, `[data-part='grabber-indicator']`, `[data-part='title']`, `[data-part='description']`, `[data-part='close-trigger']`.

Match existing states such as `[data-swipe-direction='up']`, `[data-swipe-direction='left']`, `[data-swipe-direction='right']`, `[data-disabled]`, `[aria-disabled='true']`, `[data-state='open']`. Let the component manage the attributes.

Theme rules reference `--space-content-gap`, `--size-row-min`, `--space-row-inline`, `--font-weight-label`, `--duration-interaction`, `--ease-interaction`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `position`, `inset`, `z-index`, `align-items`, `justify-content` for this component.
