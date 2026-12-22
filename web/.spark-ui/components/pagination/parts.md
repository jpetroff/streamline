# Pagination parts

Pass overrides through `parts` on `Pagination`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Pagination.Root` — count, pageSize, page/defaultPage, siblingCount, boundaryCount and onPageChange.
- `parts.prevTrigger` → `Pagination.PrevTrigger` — Previous-page trigger props, merged into its icon-only Button (variant="ghost").
- `parts.item` → `Pagination.Item` — Props shared by page items, merged into their Buttons (variant="ghost").
- `parts.ellipsis` → `Pagination.Ellipsis` — Props shared by gaps.
- `parts.nextTrigger` → `Pagination.NextTrigger` — Next-page trigger props, merged into its icon-only Button (variant="ghost").

## Custom composition

- `Pagination` exposes `Context`, `Ellipsis`, `FirstTrigger`, `Item`, `LastTrigger`, `NextTrigger`, `PrevTrigger`, `Root`, `RootProvider`

Nesting in the parts example (layout wrappers omitted)

- `Pagination.Root` → `PrevTrigger`, `Context`, `NextTrigger`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
