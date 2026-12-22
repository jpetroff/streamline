# Choose an available appointment day

Help people browse dates while keeping the entered date and calendar selection aligned.

- **ID** date-picker
- **Context** A person schedules an appointment from a set of allowed days.
- **Problem** Typing alone hides availability; a calendar alone makes known dates slower to enter.
- **Forces** Direct entry competes with visual discovery and scheduling constraints.
- **Solution** Show a labeled input and calendar trigger, identify unavailable days and keep the selected day visible.
- **Components** `field` names `date-picker`; `parts.root` receives date values, limits and change events. The app owns availability and booking validation.
- **Rules** Must revalidate availability when booking. The assembly is single-date and day-view; use public primitives for a range or another view.
- **Variations** Use `date-input` when the date is already known.
- **Relationships** Supports scheduling. See `guide pattern-date-input` and `guide pattern-field`.
- **Verification** Type and select dates by keyboard; confirm excluded days cannot be chosen and the final booking is checked again.
