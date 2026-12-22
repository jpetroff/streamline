# Move through results with the query in sync

Keep page navigation aligned with the data people are viewing.

- **ID** pagination
- **Context** A person browses a result set larger than one page.
- **Problem** Stale counts or filters can leave an empty or misleading page.
- **Forces** Fast navigation competes with asynchronous queries and changing totals.
- **Solution** Show named page controls, fetch the selected slice and reset or constrain the page when the query changes.
- **Components** `pagination` receives count and page size through its root. The app owns the query and controlled page, handles page changes and renders the result list.
- **Rules** Must keep page, page size and count consistent. Prefer a visible loading state; avoid showing old results as the newly selected page.
- **Variations** Use a single visible list when the entire result set is small.
- **Relationships** Supports result browsing. See `guide pattern-skeleton` and `guide pattern-scroll-area`.
- **Verification** Change pages and filters, including a shrinking total; confirm controls and displayed records refer to the same query.
