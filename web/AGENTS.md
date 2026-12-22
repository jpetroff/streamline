<!-- BEGIN:spark-ui -->
## Spark UI

Before creating or changing UI, run `node .spark-ui/cli.mjs init` from the app
directory. Use `node .spark-ui/cli.mjs search "<terms>"` to find components and
`node .spark-ui/cli.mjs component <name>` before using one.
If the CLI is unavailable, read `.spark-ui/instructions.md` and
`.spark-ui/project.md` directly.
<!-- END:spark-ui -->

Work from `web/`. Prefer installed Spark UI components and their local interaction
patterns. For a missing component, use `bunx shadcn@latest add @spark/<name>-svelte`.
Follow Spark’s design tokens and the local styling and accessibility guides.
Review diffs and merge updates into customized sources without overwriting local edits.
