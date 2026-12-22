# ImageCropper parts

Pass overrides through `parts` on `ImageCropper`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `ImageCropper.Root` — aspectRatio, cropShape, zoom/defaultZoom, rotation, minSize, maxSize and onCropChange.
- `parts.viewport` → `ImageCropper.Viewport` — Clipping frame props.
- `parts.image` → `ImageCropper.Image` — Image props; src and alt come from the wrapper.
- `parts.selection` → `ImageCropper.Selection` — Crop box props.
- `parts.handle` → `ImageCropper.Handle` — Props shared by resize handles.

## Custom composition

- `ImageCropper` exposes `Context`, `Grid`, `Handle`, `Image`, `Root`, `RootProvider`, `Selection`, `Viewport`

Nesting in the parts example (layout wrappers omitted)

- `ImageCropper.Root` → `Viewport`
- `ImageCropper.Viewport` → `Image`, `Selection`
- `ImageCropper.Selection` → `Handle`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
