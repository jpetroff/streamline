# Correct an invalid value in place

Help people fix one rejected value without losing the rest of the form.

- **ID** field
- **Context** A submitted form can identify the field responsible for a validation failure.
- **Problem** A general failure message leaves the person searching for what to change.
- **Forces** Timely feedback competes with allowing unfinished input.
- **Solution** Keep the value visible, show a specific correction beside its label and clear the error when validation passes.
- **Components** `field` wraps one `input` or other control. The app owns validation; pass `errorText` with `parts.root.invalid` and keep the control's form name.
- **Rules** Must associate label and error with the control. Prefer actionable corrections; avoid relying on color alone.
- **Variations** After a long form fails, add a summary linking to affected controls.
- **Relationships** Supports form submission. See `guide pattern-input`, `guide pattern-fieldset` and `guide accessibility`.
- **Verification** Reach the control by keyboard, identify its error, correct it and resubmit without losing other values.
