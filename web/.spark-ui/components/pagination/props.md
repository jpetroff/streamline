# Pagination props

Check `PaginationProps` in your installed `$lib/components/ui/pagination` entry (index.ts) for the complete local API.

- `label` — `string` — Accessible name of the navigation landmark.
- `prevLabel` — `string` — Accessible name of the previous-page button.
- `nextLabel` — `string` — Accessible name of the next-page button.
- `prevIcon` — `Snippet` — Previous-page icon. Defaults to the Tabler `chevron-left` icon.
- `nextIcon` — `Snippet` — Next-page icon. Defaults to the Tabler `chevron-right` icon.
- `ellipsisIcon` — `Snippet` — Gap marker between page ranges. Defaults to the Tabler `dots` icon.

## Parts

- `parts.root` — count, pageSize, page/defaultPage, siblingCount, boundaryCount and onPageChange.
- `parts.prevTrigger` — Previous-page trigger props, merged into its icon-only Button (variant="ghost").
- `parts.item` — Props shared by page items, merged into their Buttons (variant="ghost").
- `parts.ellipsis` — Props shared by gaps.
- `parts.nextTrigger` — Next-page trigger props, merged into its icon-only Button (variant="ghost").
