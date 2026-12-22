# Toast usage

Keep the store stable across renders. Use a title snippet with toaster.create({ title }) from an action. Pass a region label through parts.toaster. Keep actionable errors near their source.

Check `ToastProps` in your installed `$lib/components/ui/toast` entry (index.ts) for the complete local API.

For the interaction pattern, responsibilities and verification, see `guide pattern-toast`.
