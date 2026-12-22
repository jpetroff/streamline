# Splitter CSS

For one instance pass `parts={{ panel: { class: 'custom-splitter' } }}` on `Splitter`.

Selector hooks include `[data-scope='splitter']`, `[data-part='resize-trigger']`, `[data-part='root']`, `[data-part='panel']`, `[data-part='resize-trigger-indicator']`.

Match existing states such as `[data-orientation='horizontal']`, `[data-orientation='vertical']`, `[data-dragging]`, `[data-focus]`, `[data-disabled]`. Let the component manage the attributes.

Theme rules reference `--size-border`, `--color-border-divider`, `--radius-overlay`, `--color-text-primary`, `--space-panel-inset`, `--color-outline-focus`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `position`, `align-items`, `justify-content` for this component.
