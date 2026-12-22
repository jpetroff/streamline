# TagsInput CSS

For one instance pass `parts={{ control: { class: 'custom-tags-input' } }}` on `TagsInput`.

Selector hooks include `[data-scope='tags-input']`, `[data-part='root']`, `[data-part='label']`, `[data-part='control']`, `[data-part='input']`, `[data-part='item-preview']`, `[data-part='item-text']`, `[data-part='item-delete-trigger']`, `[data-part='clear-trigger']`, `[data-part='item-input']`.

Match existing states such as `[data-highlighted]`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--color-text-primary`, `--font-weight-label`, `--space-list-inset`, `--size-row-min`, `--line-height-control`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display` for this component.
