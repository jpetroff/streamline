# HoverCard CSS

For one instance pass `parts={{ trigger: { class: 'custom-hover-card' } }}` on `HoverCard`.

Selector hooks include `[data-scope='hover-card']`, `[data-part='positioner']`, `[data-part='content']`, `[data-part='trigger']`.

Match existing states such as `[data-disabled]`, `[aria-disabled='true']`, `[data-focus-visible]`. Let the component manage the attributes.

Theme rules reference `--space-content-gap`, `--size-row-min`, `--color-text-link`, `--color-text-link-hover`, `--color-text-disabled`, `--space-panel-inset`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `z-index`, `box-sizing`, `max-inline-size` for this component.
