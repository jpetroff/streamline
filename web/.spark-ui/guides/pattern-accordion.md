# Scan a long set of answers

Let readers open the sections they need while retaining an overview of the rest.

- **ID** accordion
- **Context** Readers consult related answers on a space-limited page.
- **Problem** Showing every answer hides the structure; hiding everything makes comparison difficult.
- **Forces** Compact scanning competes with reading several answers together.
- **Solution** Present descriptive headings first, then reveal each answer beside its trigger.
- **Components** `accordion` owns expansion; the app supplies stable item values and content. Configure expansion through `parts.root`.
- **Rules** Must keep triggers named. Prefer multiple expansion when comparing answers; avoid changing values when reordering.
- **Variations** Use `collapsible` for one optional region or `tabs` for peer work areas.
- **Relationships** Supports reference reading. See `guide pattern-collapsible`, `guide pattern-tabs` and `guide accessibility`.
- **Verification** Open two sections with the keyboard under the chosen expansion policy and confirm each trigger describes its panel.
