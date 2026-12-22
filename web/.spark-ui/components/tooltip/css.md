# Tooltip CSS

For one instance pass `parts={{ content: { class: 'custom-tooltip' } }}` on `Tooltip`.

Selector hooks include `[data-scope='tooltip']`, `[data-part='positioner']`, `[data-part='content']`, `[data-part='arrow']`, `[data-part='arrow-tip']`.

Theme rules reference `--available-width`, `--space-unit`, `--space-content-gap`, `--radius-control`, `--font-size-caption`, `--line-height-control`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `z-index`, `box-sizing`, `max-inline-size` for this component.
