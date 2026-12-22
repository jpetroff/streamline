# ClientOnly usage

Wrap only the browser-dependent subtree. Keep the fallback close to the mounted size. Defer browser API access until the child mounts.

Check `ClientOnlyProps` in your installed `$lib/components/ui/client-only` entry (index.ts) for the complete local API.

For the interaction pattern, responsibilities and verification, see `guide pattern-client-only`.
