# Field CSS

For one instance pass `parts={{ label: { class: 'custom-field' } }}` on `Field`.

Selector hooks include `.spark-field-label-row`, `.spark-field-root`, `.spark-field-label`, `.spark-field-helper-text`, `.spark-field-error-text`, `.spark-field-required-indicator`.

Match existing states such as `[data-disabled]`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--color-text-primary`, `--font-weight-label`, `--color-text-disabled`, `--color-text-secondary`, `--color-text-danger`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `align-items`, `justify-content` for this component.
