# Menu CSS

For one instance pass `parts={{ content: { class: 'custom-menu' } }}` on `Menu`.

Selector hooks include `[data-scope='menu']`, `[data-part='positioner']`, `[data-part='content']`, `[data-part='indicator']`, `[data-part='separator']`, `[data-part='item-group-label']`, `.spark-menu-item-action`.

Style the active trigger with `[aria-expanded='true']`. All triggers sharing a Menu receive `[data-state='open']` while the popup is open. Use `[data-highlighted]` for the highlighted menu item.

Theme rules reference `--duration-interaction`, `--ease-interaction`, `--available-width`, `--size-border`, `--color-border-divider`, `--space-list-inset`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `z-index`, `box-sizing`, `max-inline-size` for this component.
