# Commit a small edit beside its value

Let people correct one value without navigating away or saving every keystroke.

- **ID** editable
- **Context** A person renames a project or adjusts a short label.
- **Problem** A full editor adds friction; immediate persistence makes cancellation impossible.
- **Forces** Quick correction competes with deliberate commitment.
- **Solution** Start with a readable preview, enter editing, then expose named submit and cancel controls.
- **Components** `editable` owns preview and editing state through its root. The app persists committed values and handles failures.
- **Rules** Must distinguish draft text from committed data. Prefer saving on commit; avoid interpreting cancel as a change.
- **Variations** Use `input` within `field` for larger forms or several dependent edits.
- **Relationships** Supports local corrections. See `guide pattern-input` and `guide pattern-field`.
- **Verification** Edit, cancel, then edit and submit by keyboard; verify only the submitted value reaches persistence.
