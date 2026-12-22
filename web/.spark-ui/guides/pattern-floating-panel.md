# Keep tools available while working

Let people reposition a tool surface without losing the underlying workspace.

- **ID** floating-panel
- **Context** A person uses an inspector beside an editable canvas.
- **Problem** A fixed panel blocks relevant work and pointer-only movement excludes keyboard users.
- **Forces** Persistent access competes with limited screen space.
- **Solution** Open a titled tool panel with movement, resizing and close controls, leaving the workspace visible.
- **Components** `floating-panel` supplies the window surface and controls; its root manages panel geometry. The app owns tool data and sensible size constraints.
- **Rules** Must preserve keyboard movement, resizing and dismissal. Prefer sizes that keep controls visible; avoid an unreachable off-screen panel.
- **Variations** Use `drawer` for a simpler edge-bound task on smaller screens.
- **Relationships** Supports workspace tools. See `guide pattern-splitter` and `guide pattern-drawer`.
- **Verification** Move, resize and close by keyboard and pointer; verify the title and controls remain reachable.
