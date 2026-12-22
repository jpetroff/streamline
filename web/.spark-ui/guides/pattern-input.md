# Enter one value with persistent guidance

Keep a field's meaning and correction visible while the person types.

- **ID** input
- **Context** A person enters text in a form.
- **Problem** Placeholder-only labeling disappears during entry and errors can become detached from the value.
- **Forces** A compact form competes with persistent context and useful validation.
- **Solution** Place a visible field label above the control, retain helpful guidance and show a specific error when validation fails.
- **Components** `field` contains `input`; the app owns the value and validation. Native input props reach the control; related `Textarea` and `NativeSelect` exports serve other input shapes.
- **Rules** Must set a form name when submitting. Prefer the appropriate native type; avoid using a placeholder as the only label.
- **Variations** Use `number-input` for stepping quantities or `password-input` for concealed entry.
- **Relationships** Supports form entry. See `guide pattern-field` and `guide pattern-number-input`.
- **Verification** Enter, clear and correct the value by keyboard, then verify labeling and submitted data.
