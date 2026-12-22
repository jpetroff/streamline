# Reveal optional detail in place

Keep a short task readable while making supporting detail easy to reach.

- **ID** collapsible
- **Context** A person may need additional explanation within a page.
- **Problem** Always-visible detail overwhelms the task, but removing it leaves unanswered questions.
- **Forces** A short path competes with access to supporting information.
- **Solution** Place a descriptive disclosure before the optional region and retain that trigger when the region closes.
- **Components** `collapsible` contains a trigger and content; `parts.root` manages open state. The app decides which detail is optional.
- **Rules** Must keep essential instructions outside the hidden region. Prefer a trigger that names what will be revealed.
- **Variations** Use `accordion` for a coordinated collection of disclosures.
- **Relationships** Supports focused reading. See `guide pattern-accordion` and `guide accessibility`.
- **Verification** Open and close with the keyboard; confirm trigger state and focus remain understandable.
