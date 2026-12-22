# Reserve space while real content arrives

Keep the page understandable during loading without pretending that placeholders are results.

- **ID** skeleton
- **Context** A list or panel is waiting for its data.
- **Problem** Empty space gives little feedback and layout shifts disrupt reading when results arrive.
- **Forces** Stable layout competes with honest status and uncertain content size.
- **Solution** Reserve the expected row shape, announce loading once and replace placeholders with results, an empty state or an error.
- **Components** `skeleton` renders placeholder rows and a loading label. The app owns loading state, row count and the transition to actual content.
- **Rules** Must distinguish loading from an empty result. Prefer a realistic visible count; avoid leaving placeholders after failure.
- **Variations** Use `progress` when the amount of work is measurable.
- **Relationships** Supports asynchronous views. See `guide pattern-combobox` and `guide pattern-progress`.
- **Verification** Delay, fail and empty the data response; verify each state replaces loading and preserves a readable layout.
