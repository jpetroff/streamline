# Dialog CSS

For one instance pass `parts={{ content: { class: 'custom-dialog' } }}` on `Dialog`.

Selector hooks include `.spark-dialog-content`, `.spark-dialog-positioner`, `.spark-dialog-backdrop`, `.spark-dialog-title`, `.spark-dialog-description`, `.spark-dialog-close-trigger`.

Theme rules reference `--space-stack-gap`, `--space-panel-inset`, `--font-size-title`, `--font-weight-title`, `--color-text-secondary`, `--color-background-scrim`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `z-index`, `position`, `inset`, `display`, `align-items`, `justify-content` for this component.
