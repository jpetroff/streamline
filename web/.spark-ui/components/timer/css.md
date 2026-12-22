# Timer CSS

For one instance pass `parts={{ item: { class: 'custom-timer' } }}` on `Timer`.

Selector hooks include `[data-scope='timer']`, `[data-part='root']`, `[data-part='area']`, `[data-part='separator']`, `[data-part='control']`, `[data-part='action-trigger']`, `[data-slot='icon']`.

Match existing states such as `[data-disabled]`, `[aria-disabled='true']`. Let the component manage the attributes.

Theme rules reference `--space-stack-gap`, `--color-text-primary`, `--space-unit`, `--font-family-mono`, `--font-size-title`, `--color-text-secondary`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
