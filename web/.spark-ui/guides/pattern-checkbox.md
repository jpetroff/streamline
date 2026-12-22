# Select a set before applying an action

Let people review independent choices before submitting them together.

- **ID** checkbox
- **Context** A person chooses several records or form options.
- **Problem** A single selection control cannot express independent membership or partial selection.
- **Forces** Efficient bulk changes compete with clarity about what is selected.
- **Solution** Label each choice; when offering a select-all control, derive its mixed state from the selected children.
- **Components** `checkbox` owns each control's interaction through `parts.root`; the app owns selected values and derives any parent state. `fieldset` groups the choices.
- **Rules** Must preserve hidden inputs for forms. Prefer a mixed parent state for partial selection; avoid treating it as a third saved answer.
- **Variations** Use `switch` for a setting that takes effect immediately.
- **Relationships** Supports bulk actions. See `guide pattern-fieldset` and `guide pattern-switch`.
- **Verification** Toggle individual and parent choices with the keyboard and confirm submitted values match the visible selection.
