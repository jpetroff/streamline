# PinInput CSS

For one instance pass `parts={{ input: { class: 'custom-pin-input' } }}` on `PinInput`.

Selector hooks include `[data-scope='pin-input']`, `[data-part='root']`, `[data-part='label']`, `[data-part='control']`, `[data-part='input']`.

Match existing states such as `[data-complete]`, `[data-invalid]`, `[aria-invalid='true']`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--color-text-primary`, `--font-weight-label`, `--space-content-gap`, `--size-row-min`, `--color-border-selected`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
