# ToggleGroup CSS

For one instance pass `parts={{ item: { class: 'custom-toggle-group' } }}` on `ToggleGroup`.

Selector hooks include `[data-scope='toggle-group']`, `[data-part='root']`.

Match existing states such as `[aria-orientation='horizontal']`. Let the component manage the attributes.

Theme rules reference `--size-border`, `--space-list-inset`, `--color-border-divider`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
