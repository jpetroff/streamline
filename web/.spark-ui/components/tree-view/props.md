# TreeView props

Check `TreeViewProps` in your installed `$lib/components/ui/tree-view` entry (index.ts) for the complete local API.

- `label` (required) — `Snippet` — Accessible tree label.
- `nodes` (required) — `TreeViewSampleNode[]` — Nodes with globally unique IDs; children create expandable branches.
- `nodeIcon` — `Snippet<[TreeViewSampleNode, TreeViewNodeIconState]>` — Icon for every row without its own `icon`, e.g. folder/file icons. Branch and leaf icons share a column because leaf rows reserve the branch indicator's width.
- `nodeActions` — `Snippet<[TreeViewSampleNode, TreeViewNodeState]>` — Trailing controls beside each branch or leaf. Use state.focused to tab to the current row's action.
- `branchIndicator` — `Snippet` — Branch expansion arrow content. Defaults to the Tabler `chevron-right` icon, which the theme rotates when open.
- `loading` — `boolean` — The top-level nodes are on their way. The tree shows `loadingCount` placeholder rows after the nodes it already has and is marked busy. Expanded and selected values given in `parts.root` are kept and apply once their nodes arrive.
- `loadingCount` — `number` — Placeholder rows for the top level while loading, and the most for a loading branch. Default 4.

## Parts

- `parts.root` — Expanded/selected values, selectionMode, callbacks and render strategy.
- `parts.label` — Tree label props.
- `parts.tree` — Tree container props.
- `parts.branch` — Shared branch wrapper props.
- `parts.branchControl` — Shared branch row props.
- `parts.branchIndicator` — Expansion indicator props.
- `parts.branchText` — Branch text props.
- `parts.branchContent` — Child group props.
- `parts.item` — Shared leaf row props.
- `parts.itemText` — Leaf text props.
- `parts.skeleton` — Every placeholder row while loading; `index` varies the text width per row.
