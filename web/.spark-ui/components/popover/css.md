# Popover CSS

For one instance pass `parts={{ content: { class: 'custom-popover' } }}` on `Popover`.

Selector hooks include `.spark-popover-content`, `.spark-popover-positioner`, `.spark-popover-title`, `.spark-popover-description`, `.spark-popover-trigger`, `.spark-popover-close-trigger`, `.spark-button`, `.spark-popover-arrow`.

Theme rules reference `--space-stack-gap`, `--space-panel-inset`, `--font-size-title`, `--font-weight-title`, `--color-text-secondary`, `--space-content-gap`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `z-index`, `box-sizing`, `max-inline-size` for this component.
