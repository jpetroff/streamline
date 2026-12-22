# Project conventions

Streamline uses Svelte 5 and Bun. Import components from `$lib/components/ui/<name>`.
The Modern theme loads once in `src/app.css` alongside Tailwind v4. Keep application
overrides there and preserve the existing dark palette.

Check `src/lib/components/ui/` before adding anything. Use the `@spark` registry
and Svelte variants only. Keep the existing dependency pins when they satisfy
the registry requirements.
