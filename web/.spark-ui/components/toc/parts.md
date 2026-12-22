# Toc parts

Pass overrides through `parts` on `Toc`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Toc.Root` — value/defaultValue, onValueChange, rootMargin, threshold and scrollEl. Items come from items.
- `parts.content` → `Toc.Content` — Scrolling document props.
- `parts.nav` → `Toc.Nav` — Navigation landmark props.
- `parts.title` → `Toc.Title` — Heading props.
- `parts.list` → `Toc.List` — Link list props.
- `parts.item` → `Toc.Item` — Props shared by entries.
- `parts.link` → `Toc.Link` — Props shared by links.
- `parts.indicator` → `Toc.Indicator` — Active-entry marker props.

## Custom composition

- `Toc` exposes `Content`, `Context`, `Indicator`, `Item`, `Link`, `List`, `Nav`, `Root`, `RootProvider`, `Title`

Nesting in the parts example (layout wrappers omitted)

- `Toc.Root` → `Nav`
- `Toc.Nav` → `Title`, `List`
- `Toc.List` → `Indicator`, `Item`
- `Toc.Item` → `Link`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
