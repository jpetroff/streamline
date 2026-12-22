# Reflect a boolean state without changing the action name

Show alternate visual content driven by one existing state.

- **ID** swap
- **Context** An action or status has two visual presentations.
- **Problem** Independent state inside an icon can drift from the action's actual state.
- **Forces** Expressive visuals compete with a stable accessible meaning.
- **Solution** Let the owning action manage state and select the corresponding visual presentation from that state.
- **Components** `swap` displays `on` or `off` content through `parts.root.swap`. The containing button or `toggle` owns activation and the app owns the underlying state.
- **Rules** Must retain a meaningful text equivalent. Prefer one state owner; avoid treating Swap as an interactive trigger by itself.
- **Variations** Use `toggle` directly when a pressed button expresses the whole interaction.
- **Relationships** Supports state feedback. See `guide pattern-toggle` and `guide pattern-button`.
- **Verification** Change the owning state and confirm the visual, accessible name and pressed or status semantics agree.
