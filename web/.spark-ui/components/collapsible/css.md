# Collapsible CSS

For one instance pass `parts={{ content: { class: 'custom-collapsible' } }}` on `Collapsible`.

Selector hooks include `[data-scope='collapsible']`, `[data-part='root']`, `[data-part='trigger']`, `[data-part='indicator']`, `[data-part='content']`.

Match existing states such as `[data-disabled]`, `[aria-disabled='true']`, `[data-focus-visible]`, `[data-state='open']`. Let the component manage the attributes.

Theme rules reference `--space-content-gap`, `--color-text-primary`, `--radius-control`, `--font-weight-label`, `--duration-interaction`, `--ease-interaction`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
