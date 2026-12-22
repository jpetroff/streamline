# Preview supplemental context without blocking navigation

Offer a lightweight preview while leaving the primary destination accessible.

- **ID** hover-card
- **Context** A person inspects an author or referenced resource while reading.
- **Problem** Opening a new page interrupts reading, but hover-only information excludes some readers.
- **Forces** Quick inspection competes with predictable navigation and access on touch devices.
- **Solution** Keep a useful trigger and primary destination, and reveal supplemental context without making it essential to the task.
- **Components** `hover-card` connects trigger and preview; its root owns open timing. The app supplies supplemental content and an independent route to essential details.
- **Rules** Must keep essential information available without hovering. Prefer measured open delays; avoid making a required action depend on the preview.
- **Variations** Use `popover` for deliberate activation with controls.
- **Relationships** Supports contextual reading. See `guide pattern-popover` and `guide pattern-tooltip`.
- **Verification** Inspect with pointer and keyboard where supported, then complete the main task without opening the preview.
