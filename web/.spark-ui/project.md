# Project conventions

Streamline uses Svelte 5 and Bun. Import components from `$lib/components/ui/<name>`.
The default theme loads once in `src/app.css`. Use Spark semantic tokens,
`data-spark-layer` surfaces and `data-layout` for spacing and layout. The document
sets compact density for the viewer and portalled overlays. Keep shared overrides
in the application stylesheet.

Check `src/lib/components/ui/` before adding anything. Use the `@spark` registry
and Svelte variants only. Keep the existing dependency pins when they satisfy
the registry requirements.
