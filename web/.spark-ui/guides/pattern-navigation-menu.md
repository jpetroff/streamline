# Find a destination through grouped links

Make a site's sections discoverable while preserving normal link behavior.

- **ID** navigation-menu
- **Context** A person navigates a site with grouped destinations.
- **Problem** Unstructured links are hard to scan and button-only navigation loses expected browser behaviors.
- **Forces** Compact grouping competes with direct access to destinations.
- **Solution** Name the navigation region, expose direct destinations and group related links under meaningful labels.
- **Components** `navigation-menu` receives labeled `items` with destinations or link groups; the app owns routes and current-page data.
- **Rules** Must preserve actual link destinations. Prefer descriptive group labels; avoid treating navigation as a menu of unrelated commands.
- **Variations** Use `toc` for headings within one document.
- **Relationships** Supports site navigation. See `guide pattern-toc` and `guide pattern-menu`.
- **Verification** Navigate by keyboard and open a destination in another tab; confirm current-page cues and grouping remain clear.
