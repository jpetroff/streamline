# Swap CSS

For one instance pass `parts={{ onIndicator: { class: 'custom-swap' } }}` on `Swap`.

Selector hooks include `[data-scope='swap']`, `[data-part='indicator']`, `[data-part='root']`.

Match existing states such as `[data-disabled]`, `[aria-disabled='true']`. Let the component manage the attributes.

Theme rules reference `--color-text-disabled`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
