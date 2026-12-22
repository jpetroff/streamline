# ImageCropper CSS

For one instance pass `parts={{ selection: { class: 'custom-image-cropper' } }}` on `ImageCropper`.

Selector hooks include `[data-scope='image-cropper']`, `[data-part='image']`, `[data-part='handle']`, `[data-part='root']`, `[data-part='viewport']`, `[data-part='selection']`, `[data-slot='handle']`, `[data-part='grid']`.

Match existing states such as `[data-shape='circle']`, `[data-focus-visible]`, `[data-disabled]`, `[data-axis='horizontal']`, `[data-axis='vertical']`, `[data-dragging]`. Let the component manage the attributes.

Theme rules reference `--space-stack-gap`, `--color-text-primary`, `--radius-control`, `--color-background-neutral`, `--size-focus-ring`, `--color-background-scrim`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `inline-size`, `block-size`, `position`, `align-items`, `justify-content` for this component.
