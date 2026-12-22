# Show a repeating stream without demanding attention

Keep supplementary moving content readable without making motion necessary.

- **ID** marquee
- **Context** A page includes a repeating stream of logos or short messages.
- **Problem** Continuous movement distracts some readers and can prevent others from reading the content.
- **Forces** Visual rhythm competes with reading time and reduced-motion needs.
- **Solution** Keep the stream supplementary, provide a pause route and offer a static readable presentation when motion is reduced.
- **Components** `marquee` repeats `items`; its root controls movement. The app owns pause and reduced-motion presentation and the underlying content.
- **Rules** Must make all meaningful content available without motion. Prefer non-interactive repeated items; avoid duplicated focusable controls.
- **Variations** Use `carousel` for a sequence people deliberately navigate.
- **Relationships** Supports supplementary displays. See `guide pattern-carousel` and `guide accessibility`.
- **Verification** Pause movement, enable reduced motion and verify every meaningful item remains readable without chasing it.
