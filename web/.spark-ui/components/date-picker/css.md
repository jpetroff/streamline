# DatePicker CSS

For one instance pass `parts={{ content: { class: 'custom-date-picker' } }}` on `DatePicker`.

Selector hooks include `.spark-date-picker-content`, `.spark-date-picker-positioner`, `.spark-date-picker-root`, `.spark-date-picker-label`, `.spark-date-picker-title`, `.spark-date-picker-description`, `.spark-date-picker-control`, `.spark-date-picker-view-control`, `.spark-date-picker-input`, `.spark-date-picker-table`, `.spark-date-picker-table-cell-trigger`.

Match existing states such as `[data-selected]`, `[data-disabled]`, `[aria-disabled='true']`, `[data-focus-visible]`, `[data-outside-range]`, `[data-today]`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--font-weight-label`, `--color-text-primary`, `--space-stack-gap`, `--space-panel-inset`, `--font-size-title`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `z-index`, `box-sizing`, `max-inline-size`, `max-block-size`, `overflow` for this component.
