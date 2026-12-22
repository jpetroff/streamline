# RatingGroup CSS

For one instance pass `parts={{ control: { class: 'custom-rating-group' } }}` on `RatingGroup`.

Selector hooks include `[data-scope='rating-group']`, `[data-part='root']`, `[data-part='label']`, `[data-part='control']`, `[data-part='item']`, `[data-slot='rating-icon']`.

Match existing states such as `[data-layer]`, `[data-layer='fill']`, `[data-highlighted]`, `[data-half]`, `[data-disabled]`, `[data-readonly]`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--color-text-primary`, `--font-weight-label`, `--space-unit`, `--size-indicator`, `--radius-control`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
