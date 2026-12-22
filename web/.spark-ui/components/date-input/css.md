# DateInput CSS

For one instance pass `parts={{ control: { class: 'custom-date-input' } }}` on `DateInput`.

Selector hooks include `[data-scope='date-input']`, `[data-part='root']`, `[data-part='label']`, `[data-part='control']`, `[data-part='segment-group']`, `[data-part='segment']`.

Match existing states such as `[data-placeholder-shown]`, `[data-type='literal']`, `[data-disabled]`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--color-text-primary`, `--font-weight-label`, `--space-unit`, `--radius-control`, `--color-text-placeholder`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
