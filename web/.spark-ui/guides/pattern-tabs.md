# Move among related work panels

Let people change the visible panel without losing their understanding of the group.

- **ID** tabs
- **Context** A page contains several peer views of the same subject.
- **Problem** Showing every view crowds the page and separate routes may add unnecessary navigation.
- **Forces** Fast switching competes with clear panel identity and preserved work.
- **Solution** Name the tab group, give each trigger a descriptive label and connect it to its corresponding panel by a stable value.
- **Components** `tabs` receives labeled `items` and controls panel visibility through its root. The app owns panel data and any state that must survive switching.
- **Rules** Must keep trigger and panel values aligned. Prefer short labels; avoid using tabs to imply validated sequential completion.
- **Variations** Use `steps` for ordered tasks or `navigation-menu` for destinations.
- **Relationships** Supports peer work areas. See `guide pattern-steps` and `guide pattern-navigation-menu`.
- **Verification** Switch with the keyboard under the selected activation mode and verify the right panel appears and required drafts survive.
