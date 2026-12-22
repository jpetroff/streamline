# Recognize a person when their image fails

Keep a person's identity readable across image loading and failure.

- **ID** avatar
- **Context** People scan authors or collaborators in a list.
- **Problem** A missing image removes a useful recognition cue.
- **Forces** Fast visual recognition competes with incomplete profile data.
- **Solution** Place the avatar beside a visible name and keep a meaningful fallback available.
- **Components** `avatar` receives `name` and optional `src`; its root tracks image status. The app owns profile identity and image updates.
- **Rules** Must supply the person's name. Prefer adjacent text; avoid using initials as the sole distinguishing identifier.
- **Variations** Use custom fallback content for organizations or people sharing initials.
- **Relationships** Supports collaborator lists. See `guide pattern-list-item` and `guide accessibility`.
- **Verification** Block the image request and confirm the fallback and visible name still identify the person.
