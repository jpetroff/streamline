# AngleSlider CSS

For one instance pass `parts={{ valueText: { class: 'custom-angle-slider' } }}` on `AngleSlider`.

Selector hooks include `[data-scope='angle-slider']`, `[data-part='control']`, `[data-part='marker-group']`, `[data-part='thumb']`, `[data-part='marker']`, `[data-part='root']`, `[data-part='label']`, `[data-part='value-text']`.

Match existing states such as `[data-disabled]`, `[data-state='under-value']`, `[data-state='at-value']`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--color-text-primary`, `--color-text-disabled`, `--font-weight-label`, `--size-indicator`, `--size-row-min`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `position`, `border-radius`, `inset`, `pointer-events`, `inset-block` for this component.
