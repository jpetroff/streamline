# Control a time-based activity deliberately

Keep elapsed or remaining time understandable alongside the available actions.

- **ID** timer
- **Context** A person runs a timed break or activity.
- **Problem** An unlabeled clock does not explain what is being timed or what completion means.
- **Forces** Continuous display competes with readable status and precise workflow rules.
- **Solution** Name the timer, display suitable units and expose only actions appropriate to the activity.
- **Components** `timer` renders units and currently available actions; its root handles timing and callbacks. The app owns completion effects and any authoritative deadline.
- **Rules** Must label actions clearly. Prefer a separate authoritative deadline for rules that must survive reloads; avoid treating a visual countdown as enforcement.
- **Variations** Use elapsed timing rather than countdown when there is no predetermined duration.
- **Relationships** Supports timed activities. See `guide pattern-button` and `guide pattern-toast`.
- **Verification** Start, pause, resume and finish; verify displayed units, available actions and application completion behavior.
