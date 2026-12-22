# Pagination CSS

For one instance pass `parts={{ item: { class: 'custom-pagination' } }}` on `Pagination`.

Selector hooks include `[data-scope='pagination']`, `[data-part='root']`, `[data-part='item']`, `[data-part='ellipsis']`.

Match existing states such as `[data-selected]`, `[data-disabled]`, `[aria-disabled='true']`, `[data-focus-visible]`. Let the component manage the attributes.

Theme rules reference `--space-list-inset`, `--color-text-primary`, `--color-background-selected`, `--color-border-selected`, `--color-background-selected-hover`, `--color-background-selected-pressed`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
