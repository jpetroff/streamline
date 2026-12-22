# Marquee CSS

For one instance pass `parts={{ item: { class: 'custom-marquee' } }}` on `Marquee`.

Selector hooks include `[data-scope='marquee']`, `[data-part='content']`, `[data-part='root']`, `[data-part='edge']`, `[data-part='item']`.

Match existing states such as `[data-side='start']`, `[data-side='end']`, `[data-side='top']`, `[data-side='bottom']`, `[data-reverse]`, `[data-paused]`. Let the component manage the attributes.

Theme rules reference `--color-text-primary`, `--space-content-gap`, `--size-row-min`, `--space-row-inline`, `--size-border`, `--color-border-divider`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `animation-timing-function`, `animation-duration`, `animation-delay`, `animation-iteration-count`, `animation-name` for this component.
