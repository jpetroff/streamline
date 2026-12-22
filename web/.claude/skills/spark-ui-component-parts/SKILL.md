---
name: spark-ui-component-parts
description: Document or explain how to customize a Spark UI component from source. Map parts overrides, slots, compound primitives, CSS hooks and custom variations in React or Svelte.
---

# Derive customization guidance

Start with the requested component's installed entry, or `packages/<slug>/src/react.tsx` and `svelte.ts` in Spark UI. Follow its implementation, public exports, typed overrides, examples and CSS imports. For Svelte inspect the actual composition file and snippets. If the source is missing, identify the gap. A docs request alone does not require changing component code.

## Choose the smallest working change

1. Use an assembled prop for supported behavior or a slot for different content.
2. Use a typed `parts` key to change an existing primitive. Verify prop spread order, conditional rendering and which events, refs or classes the wrapper merges or replaces.
3. Use public compound primitives for structural changes. Follow the actual namespace exports and `Object.assign` attachments. Never derive names by capitalizing keys. For example, `parts.button` configures `Button.Root`. Some wrappers have no attached primitives or no `parts` prop.
4. For a repeated variation, show one local wrapper composed from the public imports. If the wrapper must change, explain the smallest edit.

## Produce compact Markdown

- `parts.md` — summarize the supplied structure. Map each supported override to its role and actual target. List additional public primitives separately. Show required nesting, where state lives, repeated items and which pieces are conditional. Include a small variation or point to `example <slug> parts`.
- `css.md` — show the exact override key and `className` (React) or `class` (Svelte), verified stable selectors and state attributes, then relevant token names. Separate functional layout and focus rules from theme appearance. Check portal scope. Prefer a local class for a single instance.
- `examples/parts.md` — when needed, provide a complete variation using the project alias. Retain accessible names, ID associations, hidden controls, positioning, forwarded props and focus behavior that the source requires. Avoid importing internals.

In an app, update affected pages under `.spark-ui/components/<slug>/`. In Spark UI, edit `parts.md`, `css.md` and `examples/parts.md` directly in `packages/llm/docs/<framework>/components/<slug>/` for React and Svelte where supported. Verify them against public source, composition and CSS; the build reads the Markdown and does not extract content from implementation files. Leave `dist/` to the build. For an explanation, return only the requested mapping or variation.

Verify against both the declared API and rendered structure. Check keyboard navigation, disabled states, form submission and dismissal where relevant. Run `pnpm test:llm` in Spark UI or query `node .spark-ui/cli.mjs parts <slug>` and `css <slug>` in an app. Flag unverified behavior.
