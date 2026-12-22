# Find an option without losing the selection

Help people narrow a long list while keeping typed text separate from the chosen value.

- **ID** combobox
- **Context** A person searches a known set of options.
- **Problem** Filtering text can be mistaken for a committed selection.
- **Forces** Fast search competes with stable identity and meaningful loading feedback.
- **Solution** Label the input, filter candidates, explain empty results and commit the chosen item's stable value.
- **Components** `combobox` builds and filters its `items`; `parts.root` exposes input and selection events. The app owns items, saved values and asynchronous loading.
- **Rules** Must distinguish search text from selection. Prefer `loading` while fetching; avoid displaying a missing selected label as a new choice.
- **Variations** Use `select` for a short fixed list without typing.
- **Relationships** Supports option selection. See `guide pattern-select` and `guide pattern-skeleton`.
- **Verification** Type a query, select by keyboard, clear it and load delayed options without changing the saved identity unexpectedly.
