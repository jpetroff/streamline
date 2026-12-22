# Clipboard CSS

For one instance pass `parts={{ input: { class: 'custom-clipboard' } }}` on `Clipboard`.

Selector hooks include `[data-scope='clipboard']`, `[data-part='root']`, `[data-part='label']`, `[data-part='input']`, `[data-part='trigger']`, `[data-slot='icon']`, `[data-part='indicator']`.

Match existing states such as `[data-copied]`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--color-text-primary`, `--font-weight-label`, `--color-icon-success`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
