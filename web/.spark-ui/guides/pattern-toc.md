# Keep a long document navigable

Let readers jump to a section and recognize their current place.

- **ID** toc
- **Context** A person reads a document with multiple heading levels.
- **Problem** Scrolling alone hides the structure and stale anchors lead to the wrong place.
- **Forces** A concise outline competes with accurate hierarchy and changing content.
- **Solution** List meaningful headings in document order, link each to its stable ID and reflect the active section.
- **Components** `toc` receives heading values, labels and depths; its root tracks sections. The app owns matching heading IDs and the document or scrolling container.
- **Rules** Must keep IDs unique and matched to values. Prefer real heading levels; avoid using visual indentation unrelated to document structure.
- **Variations** Track headings elsewhere on the page or supply children for the component's scrolling content region.
- **Relationships** Supports document reading. See `guide pattern-navigation-menu` and `guide pattern-scroll-area`.
- **Verification** Follow each link, scroll through sections and verify the active entry and heading hierarchy stay aligned.
