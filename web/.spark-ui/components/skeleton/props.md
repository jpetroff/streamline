# Skeleton props

Check `SkeletonProps` in your installed `$lib/components/ui/skeleton` entry (index.ts) for the complete local API.

- `count` — `number` — Number of placeholder rows. Show about as many as the real list fills, not more.
- `icon` — `boolean` — Give every row an icon placeholder, when the real rows have icons.
- `label` — `string | Snippet` — Announced in place of the rows.

## Parts

- `parts.item` — Every row; `index` and `width` are set per row unless given here.
