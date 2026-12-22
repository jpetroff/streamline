# ImageCropper

Crop an image within an adjustable region. Provide source and alt text and choose a suitable aspect ratio.

```svelte
<script lang="ts">
  import { ImageCropper } from '$lib/components/ui/image-cropper'
</script>

<ImageCropper src="/photo.jpg" alt="Team photo" />
```

The image and selection share a crop surface.

Registry item: `image-cropper-svelte`. See `guide installation` if missing.
