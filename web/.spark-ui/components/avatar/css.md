# Avatar CSS

For one instance pass `parts={{ root: { class: 'custom-avatar' } }}` on `Avatar`.

Selector hooks include `[data-scope='avatar']`, `[data-part='root']`, `[data-part='image']`, `[data-part='fallback']`.

Theme rules reference `--size-row-min`, `--radius-pill`, `--color-background-neutral-pressed`, `--color-text-primary`, `--font-weight-label`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `position`, `overflow`, `inline-size`, `block-size`, `object-fit` for this component.
