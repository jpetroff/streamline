# Slider CSS

For one instance pass `parts={{ range: { class: 'custom-slider' } }}` on `Slider`.

Selector hooks include `[data-scope='slider']`, `[data-part='control']`, `[data-part='track']`, `[data-part='range']`, `[data-part='marker-group']`, `[data-part='root']`, `[data-part='header']`, `[data-part='label']`, `[data-part='value-text']`, `[data-part='thumb']`, `[data-part='marker']`.

Match existing states such as `[data-orientation='vertical']`, `[data-orientation='horizontal']`, `[data-dragging]`, `[data-disabled]`, `[data-state='under-value']`, `[data-state='at-value']`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--color-text-primary`, `--space-content-gap`, `--font-weight-label`, `--color-text-secondary`, `--size-indicator`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `align-items`, `flex-direction`, `position`, `flex`, `block-size` for this component.
