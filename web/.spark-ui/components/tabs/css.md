# Tabs CSS

For one instance pass `parts={{ content: { class: 'custom-tabs' } }}` on `Tabs`.

Selector hooks include `[data-scope='tabs']`, `[data-part='root']`, `[data-part='content']`.

Match existing states such as `[data-orientation='vertical']`. Let the component manage the attributes.

Theme rules reference `--space-stack-gap`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
