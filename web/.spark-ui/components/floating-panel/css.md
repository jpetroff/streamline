# FloatingPanel CSS

For one instance pass `parts={{ body: { class: 'custom-floating-panel' } }}` on `FloatingPanel`.

Selector hooks include `[data-scope='floating-panel']`, `[data-part='positioner']`, `[data-part='content']`, `[data-part='body']`, `[data-part='header']`, `[data-part='title']`.

Theme rules reference `--space-content-gap`, `--space-stack-gap`, `--size-border`, `--color-border-divider`, `--font-weight-title`, `--space-panel-inset`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `z-index`, `box-sizing`, `flex-direction`, `flex`, `min-block-size` for this component.
