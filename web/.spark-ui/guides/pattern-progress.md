# Show how much work remains truthfully

Give a running task a labeled status that reflects real progress.

- **ID** progress
- **Context** A person waits for an upload or another measurable operation.
- **Problem** A silent wait invites retries and a fabricated percentage creates false expectations.
- **Forces** Reassurance competes with uncertain task duration.
- **Solution** Name the operation and update the indicator from actual completed work; show a final outcome when it ends.
- **Components** `progress` displays the root value and range. The app owns the task, measurement and completion or failure state.
- **Rules** Must use matching units for value and maximum. Prefer an indeterminate state when the total is unknown; avoid announcing completion before success.
- **Variations** Use `skeleton` when reserving the shape of incoming content is more useful than a quantity.
- **Relationships** Supports waiting tasks. See `guide pattern-file-upload` and `guide pattern-skeleton`.
- **Verification** Simulate progress, an unknown total and failure; verify labels and the final outcome accurately describe the task.
