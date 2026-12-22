# Compare values across records

Keep column headings aligned with their values as the available width changes.

- **ID** table
- **Context** People compare fields across records or read totals.
- **Problem** Stacking every record makes it harder to follow one column.
- **Forces** Keeping columns aligned can require more space than the panel provides.
- **Solution** Use native table sections, a caption and scoped headings. Let wide content scroll within its container.
- **Components** `table` supplies the structure. Use `list-item` for identity, `tag` for categories and `button` for record actions.
- **Rules** Must preserve heading associations and keep controls independently operable.
- **Variations** Add a footer for totals or span cells for grouped data.
- **Relationships** See `guide pattern-structured-list` when records should stack.
- **Verification** Check header associations and keyboard access to off-screen controls at narrow widths.
