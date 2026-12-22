# Switch a compact exclusive choice

Expose a few short alternatives without opening a popup.

- **ID** segment-group
- **Context** A person changes a compact mode or form choice.
- **Problem** A dropdown adds unnecessary steps and unrelated buttons obscure exclusivity.
- **Forces** Immediate scanning competes with limited label space.
- **Solution** Place short labeled segments together under a shared question and bind one stable selected value.
- **Components** `segment-group` supplies labeled items; its root owns selection and change events. The app owns the selected mode and any dependent view; `fieldset` can state the question.
- **Rules** Must keep the group meaning clear. Prefer short labels; avoid squeezing long explanations into segments.
- **Variations** Use `radio-group` for longer options and `tabs` when choosing among content panels.
- **Relationships** Supports compact choices. See `guide pattern-radio-group` and `guide pattern-tabs`.
- **Verification** Choose with the keyboard and verify exactly one saved value and the corresponding application result.
