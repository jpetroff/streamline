# Toc CSS

For one instance pass `parts={{ link: { class: 'custom-toc' } }}` on `Toc`.

Selector hooks include `[data-scope='toc']`, `[data-part='list']`, `[data-part='indicator']`, `[data-part='content']`, `[data-part='root']`, `[data-part='nav']`, `[data-part='title']`, `[data-part='item']`, `[data-part='link']`.

Match existing states such as `[data-active]`, `[data-focus-visible]`. Let the component manage the attributes.

Theme rules reference `--space-section-gap`, `--color-text-primary`, `--space-stack-gap`, `--space-content-gap`, `--font-size-caption`, `--font-weight-title`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `position`, `inset-inline-start`, `inset-block-start`, `block-size`, `overflow-y` for this component.
