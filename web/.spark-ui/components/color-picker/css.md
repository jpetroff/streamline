# ColorPicker CSS

For one instance pass `parts={{ positioner: { class: 'custom-color-picker' } }}` on `ColorPicker`.

Selector hooks include `[data-scope='color-picker']`, `[data-part='positioner']`, `[data-part='content']`, `[data-part='area']`, `[data-part='channel-slider']`, `[data-part='swatch-trigger']`, `[data-part='trigger']`, `[data-part='area-background']`, `[data-part='channel-slider-track']`, `[data-part='area-thumb']`, `[data-part='channel-slider-thumb']`, `[data-part='swatch']`.

Match existing states such as `[data-channel='alpha']`, `[data-disabled]`, `[data-state='checked']`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--color-text-primary`, `--font-weight-label`, `--space-content-gap`, `--size-row-min`, `--size-border`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `z-index`, `box-sizing`, `max-inline-size`, `position`, `block-size` for this component.
