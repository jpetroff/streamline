# Button CSS

For one instance pass `parts={{ button: { class: 'custom-button' } }}` on `Button`.

Selector hooks include `.spark-button`, `.spark-button-label`, `.spark-button-icon-slot`, `.spark-button-shortcut`, `[data-slot='icon']`, `.spark-button-default`, `.spark-button-secondary`, `.spark-button-ghost`, `[data-scope='scroll-area']`, `[data-part='viewport']`, `.spark-button-inline`, `[data-scope='menu']`.

Match existing states such as `[data-loading]`, `[data-invalid]`, `[aria-invalid='true']`, `[data-icon-only]`, `[data-disabled]`, `[aria-disabled='true']`. Let the component manage the attributes.

Theme rules reference `--radius-control`, `--font-weight-label`, `--duration-interaction`, `--ease-interaction`, `--color-icon-default`, `--color-background-action`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `align-items`, `justify-content`, `flex`, `min-inline-size`, `overflow` for this component.
