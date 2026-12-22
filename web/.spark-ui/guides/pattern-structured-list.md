# Scan records in wide and narrow spaces

Align related values across records while keeping each record readable in a narrow panel.

- **ID** structured-list
- **Context** People compare short records and act on individual items.
- **Problem** Horizontal scrolling can separate values from their labels and actions.
- **Forces** Column alignment helps comparison on wide screens. Narrow panels need a single reading order.
- **Solution** Define column labels once. Keep cells in reading order and repeat labels when stacked.
- **Components** `structured-list` groups records. `list-item` presents identity, `tag` shows categories and `button` handles actions.
- **Rules** Must keep DOM order consistent with column order and place controls inside cells.
- **Variations** Omit visible field names on self-explanatory actions or hide the wide header for familiar records.
- **Relationships** See `guide pattern-list-item` and `guide pattern-tag`.
- **Verification** Resize the container and tab through the controls. Each action should identify its record.
