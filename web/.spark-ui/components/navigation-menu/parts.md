# NavigationMenu parts

Pass overrides through `parts` on `NavigationMenu`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `NavigationMenu.Root` — value/defaultValue, onValueChange, orientation, openDelay and closeDelay.
- `parts.list` → `NavigationMenu.List` — Top-level list props.
- `parts.item` → `NavigationMenu.Item` — Props shared by top-level entries.
- `parts.trigger` → `NavigationMenu.Trigger` — Props shared by panel triggers, merged into their Buttons (variant="ghost").
- `parts.content` → `NavigationMenu.Content` — Props shared by panels.
- `parts.link` → `NavigationMenu.Link` — Props shared by links, both top-level and in panels.

## Custom composition

- `NavigationMenu` exposes `Arrow`, `Content`, `Context`, `Indicator`, `Item`, `ItemIndicator`, `Link`, `List`, `Root`, `RootProvider`, `Trigger`, `Viewport`, `ViewportPositioner`

Nesting in the parts example (layout wrappers omitted)

- `NavigationMenu.Root` → `List`
- `NavigationMenu.List` → `Item`
- `NavigationMenu.Item` → `Trigger`, `Content`, `Link`
- `NavigationMenu.Content` → `Link`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
