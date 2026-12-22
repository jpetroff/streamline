# TreeView CSS

For one instance pass `parts={{ itemText: { class: 'custom-tree-view' } }}` on `TreeView`.

Selector hooks include `[data-scope='tree-view']`, `[data-part='root']`, `[data-part='label']`, `[data-part='branch-control']`, `[data-part='item']`, `[data-part='branch-content']`, `[data-part='branch-indicator']`.

Match existing states such as `[data-selected]`, `[data-skeleton='item']`, `[data-skeleton-group]`, `[data-state='open']`. Let the component manage the attributes.

Theme rules reference `--font-weight-title`, `--space-list-inset`, `--s-combo--padding-inline`, `--space-row-inline`, `--size-icon`, `--s-combo--gap`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
