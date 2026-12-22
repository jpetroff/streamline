# Change a setting with immediate feedback

Make an on-or-off preference apply when it is changed.

- **ID** switch
- **Context** A person enables or disables a setting.
- **Problem** A control that looks immediate but requires an undisclosed save step creates uncertainty.
- **Forces** Direct control competes with asynchronous persistence and recoverable errors.
- **Solution** Use a stable setting label, apply the change and show or reverse a failed update according to application policy.
- **Components** `switch` supplies label, track, thumb and hidden input. The app handles root checked changes and owns persistence and failure recovery.
- **Rules** Must keep the label consistent across states. Prefer immediate settings for this pattern; avoid silently losing a failed update.
- **Variations** Use `checkbox` for an option collected with other form answers and submitted later.
- **Relationships** Supports preferences. See `guide pattern-checkbox` and `guide pattern-toast`.
- **Verification** Toggle by keyboard, simulate a failed save and verify the visible state and feedback describe the actual setting.
