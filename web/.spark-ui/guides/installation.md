# Installation

Spark UI distributes source via a shadcn registry. Check the project's components.json for the configured registry namespace and UI alias. Verify the component is missing before adding it.

From `web/`, use the official shadcn CLI (4.7.0 or later) with the Svelte item from the component page. For example, run `bunx shadcn@latest add @spark/dialog-svelte`. If ui.shadcn.com is unreachable, prefix the command with `REGISTRY_URL=https://5173--main--spark-ui--eugene.coder.intranet/r`.

Preserve local edits when prompted. Check dependencies in example imports, including optional Tabler icons. The component brings functional styles. Import the chosen theme once in global CSS.
