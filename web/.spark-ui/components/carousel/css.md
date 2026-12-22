# Carousel CSS

For one instance pass `parts={{ item: { class: 'custom-carousel' } }}` on `Carousel`.

Selector hooks include `[data-scope='carousel']`, `[data-part='item-group']`, `[data-part='root']`, `[data-part='control']`, `[data-part='item']`, `[data-part='indicator-group']`, `[data-part='indicator']`.

Match existing states such as `[data-orientation='vertical']`, `[data-disabled]`, `[aria-disabled='true']`, `[data-focus-visible]`, `[data-current]`. Let the component manage the attributes.

Theme rules reference `--space-stack-gap`, `--color-text-primary`, `--space-content-gap`, `--radius-overlay`, `--space-unit`, `--radius-pill`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `min-inline-size` for this component.
