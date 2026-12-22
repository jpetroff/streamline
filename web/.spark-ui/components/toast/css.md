# Toast CSS

For one instance pass `parts={{ root: { class: 'custom-toast' } }}` on `Toast`.

Selector hooks include `[data-scope='toast']`, `[data-part='root']`, `[data-part='title']`.

Match existing states such as `[data-state='closed']`, `[data-type='info']`, `[data-type='loading']`, `[data-type='warning']`, `[data-type='success']`, `[data-type='error']`. Let the component manage the attributes.

Theme rules reference `--space-panel-inset`, `--x`, `--y`, `--scale`, `--opacity`, `--z-index`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
