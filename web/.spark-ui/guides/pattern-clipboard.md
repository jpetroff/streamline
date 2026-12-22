# Copy a value with local confirmation

Let people transfer a visible value and know when copying succeeded.

- **ID** clipboard
- **Context** A person copies an invitation, identifier or code.
- **Problem** An unexplained icon or silent action leaves uncertainty about what reached the clipboard.
- **Forces** Compact controls compete with clear feedback and manual recovery.
- **Solution** Show the labeled value beside a named copy action and distinguish the copied state.
- **Components** `clipboard` reads `parts.root.value` and reports status. The app supplies the exact text and the initial and copied labels.
- **Rules** Must keep the value identifiable. Prefer local confirmation; avoid announcing copied before the operation succeeds.
- **Variations** Keep the value selectable for manual copying when clipboard access fails.
- **Relationships** Supports sharing. See `guide pattern-qr-code` and `guide accessibility`.
- **Verification** Copy the value, paste it elsewhere, and confirm feedback matches the actual result.
