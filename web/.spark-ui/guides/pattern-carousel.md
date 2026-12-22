# Browse a sequence without losing control

Let people advance through related slides at their own pace.

- **ID** carousel
- **Context** A person explores examples or product images.
- **Problem** Hidden slides are hard to discover and automatic movement can interrupt reading.
- **Forces** Limited space competes with discoverability and reading time.
- **Solution** Show the current slide with named previous and next actions and indicators of position.
- **Components** `carousel` arranges `slides` and navigation; `parts.root` manages page state. The app supplies accessible slide content and any rotation policy.
- **Rules** Must name navigation controls. Prefer user-controlled advancement; if autoplay is enabled, provide a working pause control.
- **Variations** Use a static list when comparing all entries matters more than conserving space.
- **Relationships** Supports media browsing. See `guide pattern-scroll-area` and `guide accessibility`.
- **Verification** Reach each slide by keyboard, identify its position and content, and pause any automatic rotation.
