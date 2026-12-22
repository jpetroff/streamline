# ImageCropper / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { ImageCropper } from '$lib/components/ui/image-cropper'

  const corners = ['nw', 'ne', 'sw', 'se'] as const
</script>

<ImageCropper.Root aspectRatio={1} cropShape="circle">
  <ImageCropper.Viewport>
    <ImageCropper.Image src="/photos/mountains.jpg" alt="Mountains at sunset" />
    <ImageCropper.Selection>
      <!-- Corner handles only, no grid. -->
      {#each corners as position (position)}
        <ImageCropper.Handle {position}><span data-slot="handle"></span></ImageCropper.Handle>
      {/each}
    </ImageCropper.Selection>
  </ImageCropper.Viewport>
</ImageCropper.Root>
```
