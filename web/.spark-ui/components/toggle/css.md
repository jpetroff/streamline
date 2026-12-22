# Toggle CSS

For one instance pass `parts={{ root: { class: 'custom-toggle' } }}` on `Toggle`.

Selector hooks include `[data-scope='toggle']`, `[data-part='root']`.

Theme rules reference `--space-content-gap`, `--size-row-min`, `--space-row-inline`, `--size-icon`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
