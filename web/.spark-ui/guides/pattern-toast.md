# Confirm a completed action without interrupting work

Give brief status feedback while preserving a durable route to important information.

- **ID** toast
- **Context** A person finishes a save or background action while staying on the current page.
- **Problem** Silent success invites uncertainty, but an interrupting dialog breaks the next task.
- **Forces** Low interruption competes with discoverability and short message lifetime.
- **Solution** Show concise outcome feedback after the operation and keep persistent errors or required actions near their source.
- **Components** `toast` renders notifications from a stable toaster store. The app creates notifications from completed actions and owns persistent result or error state.
- **Rules** Must keep critical information available elsewhere. Prefer one stable store per notification region; avoid success messages for unconfirmed requests.
- **Variations** Use `field` for a correction or `dialog` for a decision requiring attention.
- **Relationships** Supports action feedback. See `guide pattern-button`, `guide pattern-field` and `guide pattern-dialog`.
- **Verification** Complete and fail an action; verify feedback matches the result and remains understandable after a notification disappears.
