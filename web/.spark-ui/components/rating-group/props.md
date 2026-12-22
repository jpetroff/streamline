# RatingGroup props

Check `RatingGroupProps` in your installed `$lib/components/ui/rating-group` entry (index.ts) for the complete local API.

- `icon` — `Snippet` — Content of each rating item, usually an icon element. Defaults to the Tabler `star-filled` icon. It renders twice, a track layer and a fill layer the theme colors and clips for half values.

## Parts

- `parts.root` — count, value/defaultValue, allowHalf, onValueChange, readOnly, disabled and name.
- `parts.control` — Row of items.
- `parts.item` — Props shared by items; the index comes from the rating count.
- `parts.hiddenInput` — Native input; preserve for forms.
