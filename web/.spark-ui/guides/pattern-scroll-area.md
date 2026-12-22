# Keep a bounded region fully reachable

Constrain a secondary region without hiding its content from keyboard users.

- **ID** scroll-area
- **Context** A log, option list or inspector would otherwise dominate the page.
- **Problem** Unbounded content displaces the task, while clipped content becomes unreachable.
- **Forces** Bounded layout competes with reading, scrolling and visible focus.
- **Solution** Set an intentional region size, retain its viewport and scrollbars, and ensure focused content can become visible.
- **Components** `scroll-area` supplies viewport and scrollbar parts. The app sets root dimensions and decides whether the viewport needs a distinct accessible region name.
- **Rules** Must preserve keyboard scrolling. Prefer enough height to reveal context; avoid unnecessary nested scrolling regions.
- **Variations** Use `pagination` for data that is intentionally fetched in pages.
- **Relationships** Supports bounded inspection. See `guide pattern-json-tree-view` and `guide pattern-pagination`.
- **Verification** Scroll to the beginning and end with keyboard and pointer; verify focus is visible and no content is clipped permanently.
