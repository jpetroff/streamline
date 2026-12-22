# ListItem parts

Pass overrides through `parts` on `ListItem`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `ListItem.Root` — Row container; applied after the props passed to ListItem itself, classes combined.
- `parts.leading` → `ListItem.Leading` — Leading column around the checkbox and icon.
- `parts.checkbox` → `ListItem.Checkbox` — Checkbox mark.
- `parts.content` → `ListItem.Content` — Text column.
- `parts.label` → `ListItem.Label` — First line.
- `parts.description` → `ListItem.Description` — Second line.
- `parts.shortcut` → `ListItem.Shortcut` — Shortcut chip.
- `parts.trailing` → `ListItem.Trailing` — Trailing column around the shortcut, end icon, indicator and actions.

## Custom composition

- `ListItem` exposes `Root`, `Leading`, `Checkbox`, `Content`, `Label`, `Description`, `Shortcut`, `Trailing`, `Divider`, `Groups`
- Place `<ListItem.Divider />` between rows as a sibling. Use `aria-hidden="true"` for a decorative divider inside a listbox.
- `ListItem.Groups` renders consecutive sections from `items` using the host's `ItemGroup` and `ItemGroupLabel`. Menu, Select, Combobox and Listbox already use it. Set `group` on each item and use `dividerBefore` to separate rows within a group.

Nesting in the parts example (layout wrappers omitted)

- `ListItem.Root` → `Leading`, `Content`, `Trailing`
- `ListItem.Content` → `Label`, `Description`
- `ListItem.Trailing` → `Shortcut`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
