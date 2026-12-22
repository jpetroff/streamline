# Preview a rotation before committing

Let people explore an angle while seeing the effect on the object being rotated.

- **ID** angle-slider
- **Context** A person rotates an image or diagram.
- **Problem** A bare dial gives little evidence of the resulting orientation.
- **Forces** Immediate preview competes with expensive persistence.
- **Solution** Place a labeled dial beside the preview; update the preview during movement and save after adjustment ends.
- **Components** `field` names `angle-slider`; `parts.root` owns angle state and change callbacks. The app owns the preview and persistence.
- **Rules** Must use degrees consistently. Prefer meaningful marks; avoid saving on every movement when persistence is expensive.
- **Variations** Pair with `number-input` when exact entry is essential.
- **Relationships** Supports image editing. See `guide pattern-image-cropper` and `guide pattern-number-input`.
- **Verification** Adjust by keyboard and pointer; confirm the displayed angle, preview and saved result agree.
