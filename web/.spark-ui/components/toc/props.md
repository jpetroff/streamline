# Toc props

Check `TocProps` in your installed `$lib/components/ui/toc` entry (index.ts) for the complete local API.

- `items` (required) — `{ value: string; label: string; depth: number }[]` — Headings to track, in document order. `value` is the heading element id; `depth` is its level (2 for h2) and indents nested entries.
- `title` — `Snippet` — Navigation heading.
- `children` — `Snippet` — The document whose headings are tracked. When given, it renders in Toc.Content, which scrolls; leave it out to track headings elsewhere on the page.

## Parts

- `parts.root` — value/defaultValue, onValueChange, rootMargin, threshold and scrollEl. Items come from items.
- `parts.content` — Scrolling document props.
- `parts.nav` — Navigation landmark props.
- `parts.title` — Heading props.
- `parts.list` — Link list props.
- `parts.item` — Props shared by entries.
- `parts.link` — Props shared by links.
- `parts.indicator` — Active-entry marker props.
