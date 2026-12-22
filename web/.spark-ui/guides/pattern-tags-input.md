# Build a set of values one entry at a time

Let people review, revise and remove individual entries before saving a set.

- **ID** tags-input
- **Context** A person adds topics or recipient-like values.
- **Problem** One comma-separated string obscures individual entries and makes corrections harder.
- **Forces** Fast entry competes with validation, duplicates and deliberate removal.
- **Solution** Label the editor, turn accepted entries into identifiable tags and provide clear per-tag removal.
- **Components** `field` names `tags-input`; its root owns the value array, validation options and change events. The app owns saved values and any domain validation.
- **Rules** Must distinguish removing one tag from clearing all. Prefer a deliberate duplicate policy; avoid discarding rejected input without feedback.
- **Variations** Use `select` or `combobox` for choices restricted to a known catalog.
- **Relationships** Supports set entry. See `guide pattern-combobox` and `guide pattern-field`.
- **Verification** Add, paste, edit and remove entries by keyboard; verify validation, duplicate handling and the submitted array.
