# ImageCropper props

Check `ImageCropperProps` in your installed `$lib/components/ui/image-cropper` entry (index.ts) for the complete local API.

- `src` (required) — `string` — Image URL.
- `alt` (required) — `string` — Image alt text.
- `showGrid` — `boolean` — Draws rule-of-thirds lines inside the selection.

## Parts

- `parts.root` — aspectRatio, cropShape, zoom/defaultZoom, rotation, minSize, maxSize and onCropChange.
- `parts.viewport` — Clipping frame props.
- `parts.image` — Image props; src and alt come from the wrapper.
- `parts.selection` — Crop box props.
- `parts.handle` — Props shared by resize handles.
