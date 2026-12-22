# Accordion CSS

For one instance pass `parts={{ itemTrigger: { class: 'custom-accordion' } }}` on `Accordion`.

Selector hooks include `[data-scope='accordion']`, `[data-part='root']`, `[data-part='item']`, `[data-part='item-trigger']`, `[data-part='item-indicator']`, `[data-part='item-content']`.

Match existing states such as `[data-disabled]`, `[aria-disabled='true']`, `[data-focus-visible]`, `[data-state='open']`. Let the component manage the attributes.

Theme rules reference `--color-text-primary`, `--size-border`, `--color-border-divider`, `--space-row-inline`, `--s-focus--inset`, `--radius-control`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
