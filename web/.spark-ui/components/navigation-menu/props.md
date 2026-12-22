# NavigationMenu props

Check `NavigationMenuProps` in your installed `$lib/components/ui/navigation-menu` entry (index.ts) for the complete local API.

- `label` (required) — `string` — Accessible name of the navigation landmark.
- `items` (required) — `{ value: string label: string href?: string disabled?: boolean links?: { href: string label: string description?: string icon?: Snippet current?: boolean }[] }[]` — Top-level entries. An entry with `href` is a plain link; an entry with `links` opens a panel of links, each with an optional description and icon.
- `indicator` — `Snippet` — Open/closed marker in the end icon of each panel trigger's Button. Defaults to the Tabler `chevron-down` icon.

## Parts

- `parts.root` — value/defaultValue, onValueChange, orientation, openDelay and closeDelay.
- `parts.list` — Top-level list props.
- `parts.item` — Props shared by top-level entries.
- `parts.trigger` — Props shared by panel triggers, merged into their Buttons (variant="ghost").
- `parts.content` — Props shared by panels.
- `parts.link` — Props shared by links, both top-level and in panels.
