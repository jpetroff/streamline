# JsonTreeView CSS

For one instance pass `parts={{ tree: { class: 'custom-json-tree-view' } }}` on `JsonTreeView`.

Selector hooks include `[data-scope='json-tree-view']`, `[data-part='root']`, `[data-part='label']`, `[data-part='branch-control']`, `[data-part='item']`, `[data-part='branch-content']`, `[data-part='branch-indicator']`.

Match existing states such as `[data-selected]`, `[data-state='open']`. Let the component manage the attributes.

Theme rules reference `--font-family-mono`, `--font-weight-title`, `--space-list-inset`, `--space-content-gap`, `--size-row-min`, `--space-row-inline`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
