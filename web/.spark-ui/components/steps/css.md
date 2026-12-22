# Steps CSS

For one instance pass `parts={{ indicator: { class: 'custom-steps' } }}` on `Steps`.

Selector hooks include `[data-scope='steps']`, `[data-part='root']`, `[data-part='list']`, `[data-part='item']`, `[data-part='trigger']`, `[data-slot='label']`, `[data-slot='title']`, `[data-slot='description']`, `[data-part='indicator']`, `[data-part='separator']`, `[data-part='content']`, `[data-part='completed-content']`.

Match existing states such as `[data-orientation='vertical']`, `[data-current]`, `[data-complete]`. Let the component manage the attributes.

Theme rules reference `--space-stack-gap`, `--color-text-primary`, `--space-content-gap`, `--space-unit`, `--radius-control`, `--color-text-secondary`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
