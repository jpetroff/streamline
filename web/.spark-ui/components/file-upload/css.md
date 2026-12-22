# FileUpload CSS

For one instance pass `parts={{ dropzone: { class: 'custom-file-upload' } }}` on `FileUpload`.

Selector hooks include `[data-scope='file-upload']`, `[data-part='root']`, `[data-part='label']`, `[data-part='dropzone']`, `[data-part='item-group']`, `[data-part='item']`, `[data-part='item-size-text']`.

Match existing states such as `[data-dragging]`, `[data-disabled]`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--color-text-primary`, `--font-weight-label`, `--space-content-gap`, `--size-row-min`, `--space-panel-inset`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
