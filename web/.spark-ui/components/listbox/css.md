# Listbox CSS

For one instance pass `parts={{ content: { class: 'custom-listbox' } }}` on `Listbox`.

Selector hooks include `[data-scope='listbox']`, `[data-part='root']`, `[data-part='label']`, `[data-part='content']`.

Match existing states such as `[data-density='sm']`, `[data-orientation='horizontal']`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--font-weight-label`, `--space-list-inset`, `--size-border`, `--color-border-control`, `--radius-control`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
