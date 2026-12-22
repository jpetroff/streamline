# Give a rating with an understandable scale

Let people express a rating and distinguish preview from the submitted answer.

- **ID** rating-group
- **Context** A person rates an experience or item.
- **Problem** Unlabeled icons leave the scale ambiguous and hover can look like a saved answer.
- **Forces** Quick input competes with a clear meaning and deliberate commitment.
- **Solution** Label the question, explain the scale and show the selected rating independently of hover preview.
- **Components** `field` names `rating-group`; its root owns count, value and change events. The app owns scale meaning, persistence and any required validation.
- **Rules** Must explain what the endpoints mean. Prefer explicit half-rating support only when meaningful; avoid saving a hover preview.
- **Variations** Use `radio-group` when verbal alternatives express the answer more accurately.
- **Relationships** Supports feedback collection. See `guide pattern-radio-group` and `guide pattern-field`.
- **Verification** Preview, choose and revise by keyboard and pointer; verify the saved value matches the selected rating.
