# Compare visible options before choosing

Keep a set of alternatives visible when their differences matter.

- **ID** listbox
- **Context** A person selects from a list that should remain on screen.
- **Problem** A closed dropdown hides alternatives needed for comparison.
- **Forces** Visible comparison competes with limited space and selection complexity.
- **Solution** Show labeled options together and distinguish the focused option from committed selection.
- **Components** `listbox` builds a collection from `items`; its root owns selection mode and change events. The app owns saved values and any dependent result.
- **Rules** Must use stable values. Prefer checkbox-style markers for multiple selection; avoid treating focus movement as application commitment.
- **Variations** Use `select` when conserving space matters more than simultaneous comparison.
- **Relationships** Supports option selection. See `guide pattern-select` and `guide pattern-scroll-area`.
- **Verification** Move focus and select by keyboard; verify selected values persist independently of the focused row.
