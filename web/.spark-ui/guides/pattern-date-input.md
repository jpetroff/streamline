# Enter a familiar date without a calendar

Let people type a known date using labeled, locale-aware segments.

- **ID** date-input
- **Context** A person enters a birthday or another date they already know.
- **Problem** A calendar forces unnecessary navigation and ambiguous ordering causes mistakes.
- **Forces** Fast entry competes with locale conventions and valid date boundaries.
- **Solution** Show a labeled segmented field and explain any required range beside it.
- **Components** `field` names `date-input`; its root owns date values and change events. The app sets locale, limits and serialization policy.
- **Rules** Must use date values accepted by the installed API. Prefer explicit bounds; avoid interpreting display order as a storage format.
- **Variations** Use `date-picker` when browsing available dates helps.
- **Relationships** Supports date entry. See `guide pattern-date-picker` and `guide pattern-locale`.
- **Verification** Enter and adjust segments by keyboard; verify locale ordering, boundaries and the serialized result.
