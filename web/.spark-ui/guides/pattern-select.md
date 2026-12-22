# Choose a stable value from a compact list

Keep a form choice compact while preserving its identity and submission behavior.

- **ID** select
- **Context** A person chooses from known options in a form.
- **Problem** Saving display labels breaks when wording changes and custom markup can lose native submission.
- **Forces** Compact layout competes with readable options and form interoperability.
- **Solution** Label the control, provide uniquely valued items and reflect selection in the trigger and saved value.
- **Components** `field` labels `select`; the wrapper builds its collection and hidden select. The app owns root value arrays and change handling and supplies the hidden select's form name.
- **Rules** Must use unique stable values and preserve the hidden select. Prefer `multiple` only when the task allows several answers.
- **Variations** Use `combobox` for typing to narrow options or `listbox` for visible comparison.
- **Relationships** Supports form choices. See `guide pattern-combobox`, `guide pattern-listbox` and `guide pattern-field`.
- **Verification** Choose and clear by keyboard, submit the form and verify values rather than labels reach the application.
