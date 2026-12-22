# Explain a named control without hiding essential information

Offer a short supplemental description on focus or hover.

- **ID** tooltip
- **Context** A person needs a little more context about a compact control.
- **Problem** Extra text crowds the layout, but a hidden description cannot serve as the only usable label.
- **Forces** A compact surface competes with clear meaning and keyboard access.
- **Solution** Give the trigger its own accessible name and show a brief non-interactive description nearby.
- **Components** `tooltip` connects trigger and content through its root. The app supplies the independent trigger name and supplemental description, using the framework's trigger composition API.
- **Rules** Must keep content non-interactive and optional. Prefer brief descriptions; avoid placing required instructions only in the tooltip.
- **Variations** Use `popover` for content with controls or a deliberate interaction.
- **Relationships** Supports control discovery. See `guide pattern-popover` and `guide pattern-button`.
- **Verification** Reach the trigger by keyboard, reveal and dismiss its description, and identify the action without opening the tooltip.
