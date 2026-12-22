# DatePicker parts

Pass overrides through `parts` on `DatePicker`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `DatePicker.Root` — Single-date day calendar. value/defaultValue, onValueChange, min, max, locale and name.
- `parts.control` → `DatePicker.Control` — Input/trigger layout classes.
- `parts.input` → `DatePicker.Input` — Input placeholder, ref, classes and native events.
- `parts.trigger` → `DatePicker.Trigger` — Open-calendar trigger props, merged into its Button (variant="outline").
- `parts.positioner` → `DatePicker.Positioner` — Floating positioning container; preserve Zag coordinates.
- `parts.content` → `DatePicker.Content` — Calendar surface props and ref.
- `parts.view` → `DatePicker.View` — Day-view DOM props; view is fixed by this composition.
- `parts.viewControl` → `DatePicker.ViewControl` — Month navigation layout props.
- `parts.prevTrigger` → `DatePicker.PrevTrigger` — Previous-month trigger props, merged into its Button (variant="outline").
- `parts.rangeText` → `DatePicker.RangeText` — Visible month/year label props.
- `parts.nextTrigger` → `DatePicker.NextTrigger` — Next-month trigger props, merged into its Button (variant="outline").
- `parts.table` → `DatePicker.Table` — Calendar grid props.
- `parts.tableHead` → `DatePicker.TableHead` — Weekday header section props.
- `parts.tableRow` → `DatePicker.TableRow` — Props shared by header and week rows.
- `parts.tableHeader` → `DatePicker.TableHeader` — Props shared by weekday headers.
- `parts.tableBody` → `DatePicker.TableBody` — Calendar body props.
- `parts.tableCell` → `DatePicker.TableCell` — Props shared by date cells; the date value is supplied internally.
- `parts.tableCellTrigger` → `DatePicker.TableCellTrigger` — Props shared by selectable day buttons.

## Custom composition

- `DatePicker` exposes `ClearTrigger`, `Content`, `Context`, `Control`, `Input`, `Label`, `MonthSelect`, `NextTrigger`, `Positioner`, `PresetTrigger`, `PrevTrigger`, `RangeText`, `ValueText`, `Root`, `RootProvider`, `Table`, `TableBody`, `TableHead`, `TableRow`, `Trigger`, `TableCell`, `TableCellTrigger`, `TableHeader`, `View`, `ViewControl`, `ViewTrigger`, `WeekNumberCell`, `WeekNumberHeaderCell`, `YearSelect`

Nesting in the parts example (layout wrappers omitted)

- `DatePicker.Root` → `Control`, `Positioner`
- `DatePicker.Control` → `Input`, `Trigger`
- `DatePicker.Positioner` → `Content`
- `DatePicker.Content` → `View`
- `DatePicker.View` → `ViewControl`, `Context`
- `DatePicker.ViewControl` → `PrevTrigger`, `RangeText`, `NextTrigger`
- `DatePicker.Context` → `Table`
- `DatePicker.Table` → `TableHead`, `TableBody`
- `DatePicker.TableHead` → `TableRow`
- `DatePicker.TableRow` → `TableHeader`, `TableCell`
- `DatePicker.TableBody` → `TableRow`
- `DatePicker.TableCell` → `TableCellTrigger`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
