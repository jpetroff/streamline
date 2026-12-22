# DatePicker props

Check `DatePickerProps` in your installed `$lib/components/ui/date-picker` entry (index.ts) for the complete local API.

## Parts

- `parts.root` — Single-date day calendar. value/defaultValue, onValueChange, min, max, locale and name.
- `parts.control` — Input/trigger layout classes.
- `parts.input` — Input placeholder, ref, classes and native events.
- `parts.trigger` — Open-calendar trigger props, merged into its Button (variant="outline").
- `parts.positioner` — Floating positioning container; preserve Zag coordinates.
- `parts.content` — Calendar surface props and ref.
- `parts.view` — Day-view DOM props; view is fixed by this composition.
- `parts.viewControl` — Month navigation layout props.
- `parts.prevTrigger` — Previous-month trigger props, merged into its Button (variant="outline").
- `parts.rangeText` — Visible month/year label props.
- `parts.nextTrigger` — Next-month trigger props, merged into its Button (variant="outline").
- `parts.table` — Calendar grid props.
- `parts.tableHead` — Weekday header section props.
- `parts.tableRow` — Props shared by header and week rows.
- `parts.tableHeader` — Props shared by weekday headers.
- `parts.tableBody` — Calendar body props.
- `parts.tableCell` — Props shared by date cells; the date value is supplied internally.
- `parts.tableCellTrigger` — Props shared by selectable day buttons.
