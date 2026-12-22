# RadioGroup CSS

For one instance pass `parts={{ itemText: { class: 'custom-radio-group' } }}` on `RadioGroup`.

Selector hooks include `[data-scope='radio-group']`, `[data-part='root']`, `[data-part='label']`, `[data-part='item']`, `[data-part='item-control']`.

Match existing states such as `[data-orientation='horizontal']`, `[data-disabled]`, `[aria-disabled='true']`, `[data-readonly]`, `[aria-readonly='true']`, `[data-focus-visible]`. Let the component manage the attributes.

Theme rules reference `--space-list-inset`, `--space-stack-gap`, `--font-weight-label`, `--color-text-primary`, `--space-content-gap`, `--size-row-min`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
