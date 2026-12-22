# Answer a group of related questions

Make the shared question clear without repeating it on every option.

- **ID** fieldset
- **Context** A person chooses preferences or answers related form questions.
- **Problem** Individual labels lack the context needed to interpret the group.
- **Forces** Concise labels compete with a complete understanding of the question.
- **Solution** Introduce related controls with a legend, label each control and place group guidance or errors alongside the group.
- **Components** `fieldset` contains the controls and legend. The app owns each value and group validation; its root can mark the group invalid or disabled.
- **Rules** Must retain individual control labels. Prefer one coherent question per group; avoid using a legend as every control's only name.
- **Variations** Use `field` for one control and `radio-group` for one mutually exclusive answer.
- **Relationships** Supports forms. See `guide pattern-field`, `guide pattern-checkbox` and `guide pattern-radio-group`.
- **Verification** Read the group with assistive technology and verify the question, option labels and errors remain identifiable.
