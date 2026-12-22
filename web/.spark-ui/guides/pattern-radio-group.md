# Choose one answer from a visible set

Make mutually exclusive options easy to compare before submitting.

- **ID** radio-group
- **Context** A person chooses one plan or delivery method.
- **Problem** Independent checkboxes suggest that multiple answers can be saved.
- **Forces** Visible comparison competes with concise labeling and one committed answer.
- **Solution** State the question in a legend, show labeled alternatives and keep only one selected value.
- **Components** `fieldset` supplies the question; `radio-group` renders its `items` and hidden controls. The app owns the root value, change handler and submitted answer.
- **Rules** Must use stable values and a shared form name. Prefer descriptive labels; avoid separate boolean state for every mutually exclusive option.
- **Variations** Use `select` for a long list or `segment-group` for short adjacent choices.
- **Relationships** Supports form decisions. See `guide pattern-fieldset` and `guide pattern-segment-group`.
- **Verification** Navigate and choose by keyboard; verify only the selected option is submitted and the group question is announced.
