# Editable CSS

For one instance pass `parts={{ preview: { class: 'custom-editable' } }}` on `Editable`.

Selector hooks include `[data-scope='editable']`, `[data-part='root']`, `[data-part='label']`, `[data-part='area']`, `[data-part='preview']`, `[data-part='input']`, `[data-part='control']`.

Match existing states such as `[data-disabled]`, `[aria-disabled='true']`, `[data-focus-visible]`, `[data-placeholder-shown]`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--space-content-gap`, `--color-text-primary`, `--font-weight-label`, `--size-row-min`, `--space-row-inline`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
