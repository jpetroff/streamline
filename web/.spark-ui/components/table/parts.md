# Table parts

The assembled Table places `Table.Root` inside `Table.Container`, then renders an optional `Table.Caption` before the child sections. Customize these elements with `parts.root`, `parts.container` and `parts.caption`.

Supply `Table.Header`, `Table.Body` and optional `Table.Footer` sections with `Table.Row` children. Use `Table.HeaderCell` for th and `Table.Cell` for td. Use `Table.Root` alone when another element owns scrolling. See `example table parts`.
