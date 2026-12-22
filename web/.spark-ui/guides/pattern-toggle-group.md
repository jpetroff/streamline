# Coordinate related toolbar modes

Keep related pressed actions together with a clear selection policy.

- **ID** toggle-group
- **Context** A person chooses formatting tools or a compact set of modes.
- **Problem** Independent buttons hide whether several modes may be active together.
- **Forces** Compact presentation competes with clear group meaning and exclusivity.
- **Solution** Name the group, label its actions and configure single or multiple selection to match the task.
- **Components** `toggle-group` receives stable-valued items; its root owns value arrays and selection policy. The app applies selected modes and handles changes.
- **Rules** Must choose the selection policy deliberately. Prefer retained labels for icon-only items; avoid relying on icons alone to explain actions.
- **Variations** Use `radio-group` when one submitted answer must always be selected.
- **Relationships** Supports toolbar composition. See `guide pattern-toggle` and `guide pattern-radio-group`.
- **Verification** Navigate and activate by keyboard; verify exclusivity or multiple selection and the resulting application modes.
