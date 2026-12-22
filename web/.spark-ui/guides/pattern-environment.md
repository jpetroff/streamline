# Keep embedded controls in their host document

Let controls inside a frame or shadow root use the environment that contains them.

- **ID** environment
- **Context** An application embeds interactive content in a separate DOM root.
- **Problem** Document lookups and focus handling may target the outer page.
- **Forces** Reusable components compete with document-specific focus and overlay placement.
- **Solution** Wait for the host to mount, provide its root to descendants and coordinate overlay containers with that environment.
- **Components** `environment` exports `EnvironmentProvider`; the app supplies its `value` and mount lifecycle. `portal` controls a separate mount destination when needed.
- **Rules** Must resolve a mounted root. Prefer one provider for a shared environment; avoid assuming the provider also chooses a portal target.
- **Variations** Use the default environment for ordinary document content.
- **Relationships** Supports embedded interfaces. See `guide pattern-frame` and `guide pattern-portal`.
- **Verification** Open an embedded control and verify focus, dismissal and DOM lookups use the intended document.
