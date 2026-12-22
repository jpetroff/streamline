# StructuredList Props

`columns` is a required array of StructuredListColumn objects. Give each a unique string `key`, a string `label`, an optional single grid track `width` (default `minmax(0, 1fr)`) and optional `hideStackedLabel` (default false). Each Cell requires a matching `column` key. Set `showHeader` to false to omit the wide heading row. Native div attributes reach the root.
