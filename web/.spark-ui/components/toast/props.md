# Toast props

Check `ToastProps` in your installed `$lib/components/ui/toast` entry (index.ts) for the complete local API.

- `toaster` (required) — `ComponentProps<typeof Toaster>['toaster']` — Stable createToaster() store; create one per notification region.

## Parts

- `parts.toaster` — Notification region label and layout props.
- `parts.root` — Individual toast surface props.
- `parts.title` — Notification title props.
- `parts.description` — Notification description props.
- `parts.closeTrigger` — Dismiss trigger props, merged into its Button (variant="outline").
