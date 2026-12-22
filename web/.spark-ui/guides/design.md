# Design system

Use the project's design rules first. Spark UI shares layout, spacing and semantic tokens across controls.

- **Forms** Wrap a single control in `Field` for its label, hint and error. Use `Fieldset` with a legend for related choices. Keep the focus ring on the input control box when adding icons or actions.
- **Rows** Use `ListItem` for display. Let Menu, Select, Combobox or Listbox own the interactive row. For custom markup keep the `data-combo="block"` row with leading, mid and trailing regions. Let the description expand the row.
- **Actions** Use a regular Button for primary actions. Use `variant="inline"` inside text or a compact host such as a clearable input. Supply an accessible name for icon-only actions.
- **Spacing** Follow the surrounding density. Size icons with `--size-icon` and align controls with `--size-row-min`. Use semantic theme tokens for color and spacing so dark surfaces and density changes propagate.
- **Overlays** Keep the positioner and stacking rules. Mount the theme globally when a portal leaves its local subtree.

Use `guide themes` for density and surfaces, `css <name>` for local overrides and `guide accessibility` for interaction checks.
