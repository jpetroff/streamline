# Fieldset CSS

For one instance pass `parts={{ legend: { class: 'custom-fieldset' } }}` on `Fieldset`.

Selector hooks include `[data-scope='fieldset']`, `.spark-fieldset-root`, `[data-part='root']`, `.spark-fieldset-legend`, `[data-part='legend']`, `.spark-fieldset-helper-text`, `[data-part='helper-text']`, `.spark-fieldset-error-text`, `[data-part='error-text']`.

Match existing states such as `[data-invalid]`, `[data-disabled]`. Let the component manage the attributes.

Theme rules reference `--space-stack-gap`, `--space-panel-inset`, `--size-border`, `--color-border-divider`, `--radius-control`, `--color-text-primary`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
