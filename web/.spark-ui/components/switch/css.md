# Switch CSS

For one instance pass `parts={{ control: { class: 'custom-switch' } }}` on `Switch`.

Selector hooks include `[data-scope='switch']`, `[data-part='root']`, `[data-part='control']`, `[data-part='thumb']`.

Match existing states such as `[data-disabled]`, `[aria-disabled='true']`, `[data-readonly]`, `[aria-readonly='true']`, `[data-focus-visible]`, `[data-state='checked']`. Let the component manage the attributes.

Theme rules reference `--space-content-gap`, `--size-row-min`, `--color-text-primary`, `--color-text-disabled`, `--size-indicator`, `--size-border`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
