# Select CSS

For one instance pass `parts={{ trigger: { class: 'custom-select' } }}` on `Select`.

Selector hooks include `[data-scope='select']`, `[data-part='positioner']`, `[data-part='content']`, `[data-part='root']`, `[data-part='label']`, `[data-part='trigger']`, `[data-part='value-text']`.

Match existing states such as `[data-disabled]`, `[data-state='open']`, `[data-readonly]`, `[data-placeholder-shown]`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--font-weight-label`, `--color-text-primary`, `--color-background-field-hover`, `--color-border-control-hover`, `--color-text-placeholder`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `z-index`, `box-sizing`, `max-inline-size`, `max-block-size`, `overflow` for this component.
