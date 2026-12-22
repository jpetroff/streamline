# Expose a persistent pressed action

Let people see whether an independently toggled action is active.

- **ID** toggle
- **Context** A person enables a formatting mode or a similar persistent action.
- **Problem** An ordinary action button gives no lasting indication of state.
- **Forces** Compact controls compete with a stable name and discoverable pressed status.
- **Solution** Use a consistent label and let the button's pressed state communicate whether the action is enabled.
- **Components** `toggle` supplies a pressed button through its root; the app handles pressed changes and applies the resulting mode to the target.
- **Rules** Must keep the accessible name stable. Prefer pressed state over renaming the action; avoid using a toggle for an unrelated one-time command.
- **Variations** Use `toggle-group` for coordinated actions or `switch` for a setting.
- **Relationships** Supports persistent toolbar actions. See `guide pattern-toggle-group` and `guide pattern-switch`.
- **Verification** Toggle by keyboard and confirm the pressed state and target mode change together without losing focus.
