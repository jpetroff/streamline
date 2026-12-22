# Review a drawn signature before accepting it

Let people draw, clear and approve a signature with a usable alternative.

- **ID** signature-pad
- **Context** A workflow asks for a drawn signature.
- **Problem** Accidental strokes and drawing-only interaction can prevent a person from completing the task.
- **Forces** Expressive input competes with correction and accessible completion.
- **Solution** Label the drawing area, provide a clear action and show the captured result before final acceptance.
- **Components** `field` names `signature-pad`; its root exposes drawing state and completion events. The app owns capture, acceptance, storage and an alternative input route.
- **Rules** Must name the clear action and provide an alternative to drawing. Prefer an explicit acceptance step; avoid treating a stroke as final approval.
- **Variations** Use another acknowledgment mechanism when a drawn signature is unnecessary.
- **Relationships** Supports acknowledgment workflows. See `guide pattern-field` and `guide pattern-button`.
- **Verification** Draw, clear and redraw, then complete through the alternative route; verify only the accepted result is stored.
