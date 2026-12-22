# Offer guidance without blocking the real task

Help new users discover a workflow while preserving the choice to skip it.

- **ID** tour
- **Context** A person first encounters a workspace with unfamiliar controls.
- **Problem** Unprompted guidance interrupts experienced users and stale targets strand the sequence.
- **Forces** Discovery competes with autonomy and changing page structure.
- **Solution** Offer a named start action, present one useful step at a time and retain skip or dismiss controls.
- **Components** `tour` renders the controller returned by `useTour`; the app owns stable step IDs, mounted targets and start or dismissal policy. `portal` may provide a document-level host.
- **Rules** Must provide dismissal and valid targets. Prefer short task-oriented sequences; avoid treating the tour as the only instruction source.
- **Variations** Use persistent labels and contextual help when a sequence adds little value.
- **Relationships** Supports onboarding. See `guide pattern-tooltip` and `guide pattern-portal`.
- **Verification** Start, advance, go back and skip by keyboard; verify target positions and recovery when a target is unavailable.
