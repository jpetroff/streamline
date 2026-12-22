# StructuredList parts

`StructuredList.Root` supplies the columns. Its optional `Header` contains one `HeaderCell` per column. `Body` groups `Row` elements containing `Cell` elements. The assembled list accepts rows as children and forwards `parts.root`, `parts.header`, `parts.headerCell` and `parts.body` to the corresponding primitives. Keep the visual header free of controls. Each cell provides its own accessible label.
