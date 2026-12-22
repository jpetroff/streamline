# ScrollArea CSS

For one instance pass `parts={{ verticalThumb: { class: 'custom-scroll-area' } }}` on `ScrollArea`.

Selector hooks include `[data-scope='scroll-area']`, `[data-part='viewport']`, `[data-part='scrollbar']`, `[data-part='thumb']`, `[data-part='corner']`, `[data-part='root']`, `[data-part='content']`.

Match existing states such as `[data-orientation='vertical']`, `[data-orientation='horizontal']`, `[data-state='hidden']`, `[data-overflow-y]`, `[data-overflow-x]`. Let the component manage the attributes.

Theme rules reference `--size-border`, `--color-border-control`, `--radius-control`, `--space-stack-gap`, `--space-unit`, `--radius-pill`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `inline-size`, `block-size`, `scrollbar-width` for this component.
