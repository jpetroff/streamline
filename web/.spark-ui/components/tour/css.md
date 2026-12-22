# Tour CSS

For one instance pass `parts={{ content: { class: 'custom-tour' } }}` on `Tour`.

Selector hooks include `[data-scope='tour']`, `[data-part='backdrop']`, `[data-part='spotlight']`, `[data-part='positioner']`, `[data-part='content']`, `[data-part='arrow']`, `[data-part='arrow-tip']`, `[data-part='progress-text']`, `[data-part='title']`, `[data-part='description']`, `[data-part='control']`, `[data-part='action-trigger']`.

Match existing states such as `[data-type='dialog']`, `[data-type='floating']`, `[data-disabled]`, `[aria-disabled='true']`, `[data-focus-visible]`. Let the component manage the attributes.

Theme rules reference `--color-background-scrim`, `--size-focus-ring`, `--color-border-selected`, `--duration-interaction`, `--ease-interaction`, `--space-content-gap`. Prefer scoped overrides.

Keep functional CSS enabled. It sets `display`, `z-index`, `position`, `inset`, `align-items`, `justify-content` for this component.
