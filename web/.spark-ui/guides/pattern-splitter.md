# Give adjacent work areas adjustable room

Let people resize neighboring panels while preserving usable minimum sizes.

- **ID** splitter
- **Context** A person works with a document and an adjacent inspector or outline.
- **Problem** One fixed ratio cannot fit every task and unrestricted resizing can hide essential controls.
- **Forces** Flexible space competes with readable panels and keyboard access.
- **Solution** Place a named resize handle between stable panels and constrain each panel to a useful size.
- **Components** `splitter` derives panels and initial sizes from `panels`; its root handles resizing. The app owns panel IDs, size constraints and any persisted layout.
- **Rules** Must keep panel IDs stable. Prefer sizes totaling the available percentage; avoid constraints that make all panels unusable.
- **Variations** Use `drawer` to move a secondary task out of the main layout on small screens.
- **Relationships** Supports workspaces. See `guide pattern-floating-panel` and `guide pattern-drawer`.
- **Verification** Resize with pointer and keyboard to each limit; verify both panels and the handle remain usable.
