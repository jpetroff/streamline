# Combobox CSS

For one instance pass `parts={{ content: { class: 'custom-combobox' } }}` on `Combobox`.

Selector hooks include `[data-scope='combobox']`, `[data-part='positioner']`, `[data-part='content']`, `[data-part='control']`, `[data-part='root']`, `[data-part='label']`, `[data-part='trigger']`, `[data-slot='icon']`, `[data-part='empty']`.

Match existing states such as `[data-value-pending]`, `[data-state='open']`. Let the component manage the attributes.

Theme rules reference `--space-field-gap`, `--font-weight-label`, `--duration-interaction`, `--ease-interaction`, `--reference-width`, `--available-width`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `z-index`, `box-sizing`, `max-inline-size`, `max-block-size`, `overflow` for this component.
