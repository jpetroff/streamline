# Keep focus inside a temporary task

Contain keyboard focus only while a region requires exclusive attention.

- **ID** focus-trap
- **Context** A custom interaction temporarily requires the user to finish or leave one region.
- **Problem** Tab can escape into unrelated controls, or a permanent trap can block the rest of the page.
- **Forces** Focused interaction competes with a reliable exit and restoration path.
- **Solution** Choose an initial control, activate trapping for the task, then deactivate and restore focus when leaving.
- **Components** `focus-trap` contains focusable children; the app controls activation through `disabled` and owns the exit action and restoration target.
- **Rules** Must provide an exit. Prefer the focus handling already supplied by `dialog` for modals; avoid nesting independent active traps.
- **Variations** Use no trap for ordinary non-modal page regions.
- **Relationships** Supports custom modal tasks. See `guide pattern-dialog` and `guide accessibility`.
- **Verification** Tab forward and backward while active, leave the region, and verify focus returns and the page becomes reachable.
