# QrCode CSS

For one instance pass `parts={{ frame: { class: 'custom-qr-code' } }}` on `QrCode`.

Selector hooks include `[data-scope='qr-code']`, `[data-part='root']`, `[data-part='frame']`, `[data-part='pattern']`, `[data-part='overlay']`, `[data-part='download-trigger']`, `[data-slot='icon']`.

Match existing states such as `[data-disabled]`, `[aria-disabled='true']`. Let the component manage the attributes.

Theme rules reference `--space-stack-gap`, `--color-text-primary`, `--space-unit`, `--radius-control`, `--color-background-action`, `--color-text-on-strong`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `inline-size` for this component.
