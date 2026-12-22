# Resolve a decision and return to the task

Give a focused decision a clear title, completion path and way back.

- **ID** dialog
- **Context** A person opens a short task that interrupts the current page.
- **Problem** An unnamed or inescapable modal removes context and leaves focus stranded.
- **Forces** Focused attention competes with preserving the previous task.
- **Solution** Open from a named trigger, explain the decision, offer completion and cancellation, then return focus appropriately.
- **Components** `dialog` supplies title, backdrop, positioned content and close action. Its root owns visibility; the app owns the decision and any pending request.
- **Rules** Must keep title and dismissal accessible. Prefer explicit action labels; avoid closing on failed validation.
- **Variations** Use `popover` for a small contextual interaction or `drawer` for a longer side task.
- **Relationships** Supports interrupted tasks. See `guide pattern-popover`, `guide pattern-drawer` and `guide accessibility`.
- **Verification** Open by keyboard, navigate the modal, cancel with Escape and confirm focus returns to a usable trigger.
