# Complete a side task without losing context

Keep a longer secondary task connected to the page that opened it.

- **ID** drawer
- **Context** A person reviews a cart or edits details beside the main workflow.
- **Problem** A new page loses context, while an untitled overlay obscures its purpose.
- **Forces** Room for editing competes with access to the originating task.
- **Solution** Open a titled edge panel, keep its content scrollable and provide a clear close action.
- **Components** `drawer` supplies the trigger, panel, backdrop and grabber; `parts.root` manages visibility and swipe direction. The app owns draft data and save behavior.
- **Rules** Must preserve keyboard dismissal and focus return. Prefer explicit save behavior; avoid treating dismissal as a successful save.
- **Variations** Use `dialog` for a short decision needing focused attention.
- **Relationships** Supports secondary tasks. See `guide pattern-dialog` and `guide pattern-scroll-area`.
- **Verification** Open, scroll, edit and dismiss by keyboard; confirm focus returns and draft handling follows application policy.
