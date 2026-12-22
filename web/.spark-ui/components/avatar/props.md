# Avatar props

Check `AvatarProps` in your installed `$lib/components/ui/avatar` entry (index.ts) for the complete local API.

- `name` (required) — `string` — Person or entity name; the image alt text and the source of the default initials.
- `src` — `string` — Image URL. The fallback shows while it loads and when it fails.
- `fallback` — `Snippet` — Fallback content. Defaults to up to two initials taken from name.

## Parts

- `parts.root` — onStatusChange and root DOM props.
- `parts.image` — Image props; src and alt come from the wrapper.
- `parts.fallback` — Fallback props.
