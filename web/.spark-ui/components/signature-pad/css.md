# SignaturePad CSS

For one instance pass `parts={{ control: { class: 'custom-signature-pad' } }}` on `SignaturePad`.

Selector hooks include `[data-scope='signature-pad']`, `[data-part='control']`, `[data-part='guide']`, `[data-part='root']`, `[data-part='label']`, `[data-part='segment']`, `[data-part='clear-trigger']`.

Match existing states such as `[data-disabled]`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--color-text-primary`, `--font-weight-label`, `--size-border`, `--color-border-control`, `--radius-control`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `box-sizing`, `position`, `pointer-events` for this component.
