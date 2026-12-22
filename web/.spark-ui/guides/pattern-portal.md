# Keep an overlay in the right visual environment

Mount overlay content where positioning, stacking and theme tokens remain coherent.

- **ID** portal
- **Context** An overlay must escape a clipping ancestor or use a dedicated host.
- **Problem** Moving content can fix clipping while losing theme inheritance or targeting the wrong document.
- **Forces** Freedom from clipping competes with scoped styling and environment boundaries.
- **Solution** Choose a mounted container, place the needed theme tokens there and preserve the overlay's positioning structure.
- **Components** `portal` relocates children; the app chooses `container` or inline rendering with `disabled`. The overlay component continues to own focus and dismissal.
- **Rules** Must check the target's theme and document. Prefer a shared overlay host; avoid treating relocation as focus management.
- **Variations** Keep content inline when clipping and stacking do not require relocation.
- **Relationships** Supports overlay composition. See `guide pattern-environment`, `guide pattern-dialog` and `guide themes`.
- **Verification** Open inside a clipped and themed region; verify positioning, colors, keyboard access and dismissal after relocation.
