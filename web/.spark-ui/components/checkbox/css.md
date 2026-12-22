# Checkbox CSS

For one instance pass `parts={{ label: { class: 'custom-checkbox' } }}` on `Checkbox`.

Selector hooks include `.spark-checkbox-root`, `.spark-checkbox-control`.

Match existing states such as `[data-disabled]`, `[aria-disabled='true']`, `[data-readonly]`, `[aria-readonly='true']`, `[data-state='checked']`, `[data-state='indeterminate']`. Let the component manage the attributes.

Theme rules reference `--space-unit`, `--space-content-gap`, `--color-text-primary`, `--color-text-disabled`, `--color-background-neutral-hover`, `--color-background-selected-hover`. Prefer scoped overrides.
