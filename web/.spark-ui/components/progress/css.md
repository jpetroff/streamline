# Progress CSS

For one instance pass `parts={{ circleRange: { class: 'custom-progress' } }}` on `Progress`.

Selector hooks include `[data-scope='progress']`, `[data-part='circle']`, `[data-part='circle-container']`, `[data-part='track']`, `[data-part='range']`, `[data-part='root']`, `[data-part='label']`, `[data-part='value-text']`, `[data-part='circle-track']`, `[data-part='circle-range']`.

Match existing states such as `[data-orientation='vertical']`, `[data-type='circular']`, `[data-state='indeterminate']`. Let the component manage the attributes.

Theme rules reference `--space-content-gap`, `--space-stack-gap`, `--color-text-primary`, `--font-weight-label`, `--size-track`, `--radius-pill`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `position`, `place-items`, `grid-area`, `overflow`, `block-size` for this component.
