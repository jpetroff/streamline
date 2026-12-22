# Carousel parts

Pass overrides through `parts` on `Carousel`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `Carousel.Root` — page/defaultPage, onPageChange, slidesPerPage, spacing, loop, autoplay and orientation.
- `parts.control` → `Carousel.Control` — Row with the buttons and slides.
- `parts.itemGroup` → `Carousel.ItemGroup` — Scrolling track props.
- `parts.item` → `Carousel.Item` — Props shared by slides.
- `parts.prevTrigger` → `Carousel.PrevTrigger` — Previous trigger props, merged into its icon-only Button (variant="outline").
- `parts.nextTrigger` → `Carousel.NextTrigger` — Next trigger props, merged into its icon-only Button (variant="outline").
- `parts.indicatorGroup` → `Carousel.IndicatorGroup` — Page dot row props.
- `parts.indicator` → `Carousel.Indicator` — Props shared by page dots.

## Custom composition

- `Carousel` exposes `AutoplayIndicator`, `ProgressText`, `AutoplayTrigger`, `Context`, `Control`, `Indicator`, `IndicatorGroup`, `Item`, `ItemGroup`, `NextTrigger`, `PrevTrigger`, `Root`, `RootProvider`

Nesting in the parts example (layout wrappers omitted)

- `Carousel.Root` → `ItemGroup`, `Control`
- `Carousel.ItemGroup` → `Item`
- `Carousel.Control` → `PrevTrigger`, `IndicatorGroup`, `NextTrigger`
- `Carousel.IndicatorGroup` → `Indicator`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
