# Edit a bounded quantity without losing partial input

Let people type or step a quantity while preserving unfinished edits.

- **ID** number-input
- **Context** A person changes a quantity, price or measured value.
- **Problem** Converting every keystroke directly to a number can erase empty or incomplete input.
- **Forces** Responsive calculations compete with flexible typing and valid bounds.
- **Solution** Label the quantity and unit, configure bounds and step, then validate the numeric result before committing.
- **Components** `field` names `number-input`; its root exposes a string value and numeric change detail. The app owns committed data and calculations.
- **Rules** Must handle empty and incomplete edits. Prefer explicit bounds and units; avoid silently converting an empty value to zero.
- **Variations** Use `slider` for approximate exploration with a visible range.
- **Relationships** Supports quantity entry. See `guide pattern-slider` and `guide pattern-format`.
- **Verification** Type, clear, step and exceed limits by keyboard; verify drafts survive and only valid quantities are committed.
