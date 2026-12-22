# Choose a contextual action deliberately

Keep secondary actions compact while preserving clear activation behavior.

- **ID** menu
- **Context** A person needs actions for a selected record.
- **Problem** Always-visible actions crowd the row, while an unnamed menu hides available choices.
- **Forces** Compact presentation competes with discoverable actions and safe dispatch.
- **Solution** Open a named trigger, present verb-based actions and dispatch the selected stable value to application logic.
- **Components** `menu` owns popup focus and selection; the app handles `parts.root.onSelect`, checked changes and secondary actions as needed.
- **Rules** Must label icon-only triggers. Prefer a visible primary action when one dominates; avoid using an action menu for a saved form choice.
- **Variations** Use `select` for choosing a value or `dialog` for a decision needing more context.
- **Relationships** Supports record actions. See `guide pattern-list-item` and `guide pattern-dialog`.
- **Verification** Open, navigate, select and dismiss by keyboard; verify each choice runs the intended action once.
