# Keep a submitted action understandable

Show a pending action without losing the user's place.

- **ID** button
- **Context** A person saves a form whose request takes time.
- **Problem** Repeated activation can duplicate work and unclear feedback invites retries.
- **Forces** Responsive feedback competes with retaining focus and a useful label.
- **Solution** Give the action a verb, mark it loading while awaiting the result, then show success or a recoverable failure.
- **Components** `button` receives `loading` and the activation handler. The app owns the pending request; `field` holds any correction and `toast` may report completion.
- **Rules** Must choose the form button type explicitly. Prefer a stable label; avoid claiming success before the request completes.
- **Variations** Use an inline variant for an action inside a compact host.
- **Relationships** Supports form submission. See `guide pattern-field` and `guide pattern-toast`.
- **Verification** Activate by keyboard; verify pending feedback, one application request, and a visible result or correction.
