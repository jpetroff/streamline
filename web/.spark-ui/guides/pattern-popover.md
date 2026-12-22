# Adjust a contextual option beside its trigger

Keep a small interaction near the place where its result matters.

- **ID** popover
- **Context** A person changes an option without leaving the current view.
- **Problem** A separate page loses context and a tooltip cannot host a deliberate interaction.
- **Forces** Local context competes with space, dismissal and focus clarity.
- **Solution** Open titled content beside a named trigger, expose the adjustment and provide a clear close route.
- **Components** `popover` supplies trigger, positioner, titled content and dismissal; its root owns visibility. The app owns any draft and commitment policy.
- **Rules** Must retain positioning and accessible naming. Prefer an explicit result for changes needing confirmation; avoid assuming close means save.
- **Variations** Use `dialog` for a task requiring modal focus or `tooltip` for a short description.
- **Relationships** Supports contextual editing. See `guide pattern-dialog` and `guide pattern-tooltip`.
- **Verification** Open by keyboard, reach the content, change the option and dismiss; confirm focus and saved state follow the intended policy.
