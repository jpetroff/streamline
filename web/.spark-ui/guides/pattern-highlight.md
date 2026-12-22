# Explain why a search result matched

Mark matching text while preserving the complete result label.

- **ID** highlight
- **Context** A person scans filtered search results.
- **Problem** A result without context is hard to distinguish; replacing the label with a match loses meaning.
- **Forces** Quick scanning competes with readable, stable labels.
- **Solution** Render the full label with matching terms marked and leave selection tied to the original result identity.
- **Components** `highlight` receives `text` and `query`. The containing `combobox` or result list owns selection; the app owns search state.
- **Rules** Must preserve the original text. Prefer marks within readable context; avoid using matched substrings as item IDs.
- **Variations** For empty queries, display the unabridged label without implying a match.
- **Relationships** Supports search. See `guide pattern-combobox` and `guide pattern-list-item`.
- **Verification** Search for partial and repeated terms, then verify the complete label and selection identity stay intact.
