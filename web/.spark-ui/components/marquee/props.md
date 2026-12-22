# Marquee props

Check `MarqueeProps` in your installed `$lib/components/ui/marquee` entry (index.ts) for the complete local API.

- `items` (required) — `Snippet[]` — Content that scrolls in a loop. Content repeats it as needed to fill the viewport.
- `edges` — `boolean` — Fades the leading and trailing edges.

## Parts

- `parts.root` — side, speed, spacing, autoFill, pauseOnInteraction, loopCount, delay, reverse and paused.
- `parts.viewport` — Clipping viewport props.
- `parts.content` — Content strip props, shared by its repeated copies.
- `parts.item` — Props shared by items.
