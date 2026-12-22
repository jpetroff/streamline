# TreeView parts

Pass overrides through `parts` on `TreeView`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `TreeView.Root` — Expanded/selected values, selectionMode, callbacks and render strategy.
- `parts.label` → `TreeView.Label` — Tree label props.
- `parts.tree` → `TreeView.Tree` — Tree container props.
- `parts.branch` → `TreeView.Branch` — Shared branch wrapper props.
- `parts.branchControl` → `TreeView.BranchControl` — Shared branch row props.
- `parts.branchIndicator` → `TreeView.BranchIndicator` — Expansion indicator props.
- `parts.branchText` → `TreeView.BranchText` — Branch text props.
- `parts.branchContent` → `TreeView.BranchContent` — Child group props.
- `parts.item` → `TreeView.Item` — Shared leaf row props.
- `parts.itemText` → `TreeView.ItemText` — Leaf text props.
- `parts.skeleton` → `Skeleton.Item` — Every placeholder row while loading; `index` varies the text width per row.

## Custom composition

- `TreeView` exposes `Branch`, `BranchContent`, `BranchControl`, `BranchIndentGuide`, `BranchIndicator`, `BranchText`, `BranchTrigger`, `Context`, `Item`, `ItemIndicator`, `ItemText`, `Label`, `NodeCheckbox`, `NodeCheckboxIndicator`, `NodeRenameInput`, `NodeContext`, `NodeProvider`, `Root`, `RootProvider`, `Tree`

Nesting in the parts example (layout wrappers omitted)

- `TreeView.NodeProvider` → `Branch`, `Item`
- `TreeView.Branch` → `BranchControl`, `BranchContent`
- `TreeView.BranchControl` → `BranchIndicator`, `BranchText`
- `TreeView.Item` → `ItemText`
- `TreeView.Root` → `Label`, `Tree`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
