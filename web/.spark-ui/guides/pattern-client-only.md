# Reserve room for a browser-dependent view

Show a stable page while a browser-dependent subtree becomes available.

- **ID** client-only
- **Context** A page includes a feature that can only mount in the browser.
- **Problem** Accessing browser APIs too early fails; an empty initial region causes layout movement.
- **Forces** Early page rendering competes with access to the browser environment.
- **Solution** Render a size-appropriate fallback, then mount the browser-dependent child after the client is ready.
- **Components** `client-only` gates its children after mount; the app supplies fallback content and keeps browser API access inside the deferred subtree.
- **Rules** Must defer browser API evaluation as well as markup. Prefer a fallback close to the final size.
- **Variations** Use `skeleton` for a visual placeholder; keep essential content available independently.
- **Relationships** Supports page initialization. See `guide pattern-skeleton` and `guide pattern-environment`.
- **Verification** Load the page from an initial render and confirm no browser API runs early and the reserved region stays stable.
