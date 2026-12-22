# Enter or paste a verification code intact

Let people complete a short code without losing zeros or paste support.

- **ID** pin-input
- **Context** A person transfers a code from another channel.
- **Problem** Treating a code as a number drops leading zeros and isolated cells can obstruct pasting.
- **Forces** Segmented readability competes with continuous text entry.
- **Solution** Name the code field, match the cell count to the expected length and keep full-code paste and completion feedback available.
- **Components** `pin-input` renders `length` cells and a hidden input. The app handles completion through the root and owns verification, errors and retry policy.
- **Rules** Must preserve the code as text. Prefer one-time-code behavior when applicable; avoid treating completion as successful verification.
- **Variations** Use `input` for codes whose length is not fixed.
- **Relationships** Supports verification. See `guide pattern-field` and `guide pattern-button`.
- **Verification** Paste a code starting with zero, edit a middle cell and verify the submitted text and error recovery.
