# Continue a sequence without losing previous answers

Make a multi-stage task understandable and preserve work when moving between stages.

- **ID** steps
- **Context** A person completes a sequence of related form sections.
- **Problem** A long form obscures progress and unrestricted advancement may bypass required information.
- **Forces** Manageable stages compete with validation and the ability to review prior work.
- **Solution** Name each stage, keep its answers in application state and validate before advancing when order matters.
- **Components** `steps` renders ordered items, panels and navigation; its root owns the active step. The app owns answers, validation and final submission.
- **Rules** Must distinguish reaching the last step from successful submission. Prefer a completion view; avoid assuming `linear` performs application validation.
- **Variations** Use `tabs` for peer panels that may be visited in any order.
- **Relationships** Supports staged tasks. See `guide pattern-tabs` and `guide pattern-field`.
- **Verification** Advance, return and correct an answer; verify values persist and completion appears only after the application accepts the task.
