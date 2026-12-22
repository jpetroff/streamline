# Frame an image before saving it

Let people adjust the visible region while preserving the original image.

- **ID** image-cropper
- **Context** A person prepares a profile or cover image.
- **Problem** Automatic cropping can remove the subject, and replacing the source prevents correction.
- **Forces** Consistent output dimensions compete with control over composition.
- **Solution** Show the source in a crop surface, choose the destination aspect ratio and preview the result before saving.
- **Components** `image-cropper` receives `src`, `alt` and root crop configuration. The app owns the original image, crop result and export step.
- **Rules** Must retain the original until the edit is accepted. Prefer a destination-specific aspect ratio; avoid equating crop state with an exported file.
- **Variations** Offer another image-selection or cropping route when drawing interaction is unsuitable.
- **Relationships** Supports image editing. See `guide pattern-file-upload` and `guide pattern-angle-slider`.
- **Verification** Adjust and cancel a crop, then accept one; verify the saved region and ratio match the preview.
