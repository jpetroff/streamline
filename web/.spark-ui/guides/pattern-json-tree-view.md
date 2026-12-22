# Inspect nested data without expanding everything

Help people explore structured data while keeping its hierarchy understandable.

- **ID** json-tree-view
- **Context** A person inspects a nested application response or settings object.
- **Problem** A fully expanded payload overwhelms the page and obscures parent-child relationships.
- **Forces** Complete inspection competes with bounded space and readable context.
- **Solution** Name the data region, begin at a useful expansion depth and allow branches to be explored on demand.
- **Components** `json-tree-view` receives `data` and `label` and builds its tree; its root owns expansion. The app selects the payload and bounds the viewing region.
- **Rules** Must identify the data being inspected. Prefer a bounded height for large objects; avoid presenting the inspector as an editable form.
- **Variations** Use `tree-view` for domain nodes with application selection behavior.
- **Relationships** Supports diagnostics. See `guide pattern-tree-view` and `guide pattern-scroll-area`.
- **Verification** Expand and collapse nested values by keyboard and verify context remains readable for a large payload.
