# Explore a hierarchy without confusing expansion and selection

Keep node identity stable while people reveal branches and choose items.

- **ID** tree-view
- **Context** A person navigates nested files or domain records.
- **Problem** Treating an expanded branch as the selected answer loses the distinction between exploration and choice.
- **Forces** Compact hierarchy competes with discoverable children and stable selection.
- **Solution** Label the tree, assign unique node IDs and let branch expansion reveal children independently of selection.
- **Components** `tree-view` builds its collection from `nodes`; its root manages expanded and selected values separately. The app owns node data, loading and the effect of selection.
- **Rules** Must keep IDs globally unique. Prefer explicit loading feedback; avoid discarding controlled values just because their nodes have not arrived.
- **Variations** Use `json-tree-view` for inspecting arbitrary structured data without domain node modeling.
- **Relationships** Supports hierarchical navigation. See `guide pattern-json-tree-view` and `guide pattern-skeleton`.
- **Verification** Expand and select with the keyboard, load delayed nodes and verify focus, selection and expansion remain distinct.
