# Explore a bounded value with live feedback

Let people adjust a value while seeing its practical effect.

- **ID** slider
- **Context** A person sets volume, zoom or a bounded range.
- **Problem** A numeric field alone hides the available range and coarse dragging can obscure precision.
- **Forces** Fast exploration competes with exact values and costly updates.
- **Solution** Label the control and limits, show the current value and preview changes before committing expensive work.
- **Components** `field` labels `slider`; its root owns an array of values and change callbacks. The app owns preview and persistence; `thumbs` must match the intended values.
- **Rules** Must label each range handle. Prefer meaningful steps; avoid committing expensive requests on every movement when an end event suffices.
- **Variations** Pair with `number-input` when precise entry is necessary.
- **Relationships** Supports continuous adjustment. See `guide pattern-number-input` and `guide pattern-angle-slider`.
- **Verification** Adjust each handle by keyboard and pointer; verify limits, value ordering, preview and committed result.
