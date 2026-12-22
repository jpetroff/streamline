# Input CSS

For one instance pass `parts={{ control: { class: 'custom-input' } }}` on `Input`.

Selector hooks include `.spark-field-textarea`, `.spark-field-input`, `.spark-field-select`, `.spark-input-control`, `[data-slot='icon']`, `.spark-input-slot`.

Match existing states such as `[data-side='start']`, `[data-side='end']`, `[data-side='top']`, `[data-side='bottom']`, `[data-clearable]`. Let the component manage the attributes.

Theme rules reference `--space-content-gap`, `--space-row-inline`, `--space-field-end`, `--color-icon-disabled`, `--line-height-control`, `--size-icon`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `resize` for this component.
