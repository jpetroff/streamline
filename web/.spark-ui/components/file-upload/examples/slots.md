# FileUpload / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { FileUpload } from '$lib/components/ui/file-upload'
  import { Field } from '$lib/components/ui/field'
</script>

<!-- The trigger is any element the snippet renders; it keeps its own look and opens the file picker. -->
<Field>
  {#snippet label()}Attachments{/snippet}
  <FileUpload>
    {#snippet dropzoneText()}<span aria-hidden="true">☁</span> Drop PDFs here <small>(max 10 MB)</small>{/snippet}
    {#snippet trigger(props)}<Button variant="outline" {...props()}>Select files</Button>{/snippet}
    {#snippet deleteIcon()}🗑{/snippet}
  </FileUpload>
</Field>
```
