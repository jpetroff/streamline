# FileUpload / object

Use the assembled component.

```svelte
<script lang="ts">
  import { FileUpload } from '$lib/components/ui/file-upload'
  import { Field } from '$lib/components/ui/field'
</script>

{#snippet label()}Résumé{/snippet}
{#snippet dropzoneText()}Drop a PDF or{/snippet}

<Field {label}>
  <!-- Text alone is a plain-text trigger that reads as part of the drop zone sentence. -->
  <FileUpload
    {dropzoneText}
    trigger="browse"
    deleteLabel="Remove résumé"
    parts={{
      root: {
        accept: 'application/pdf',
        maxFiles: 1,
        maxFileSize: 5_000_000,
        onFileAccept: ({ files }) => console.log(files),
      },
      hiddenInput: { name: 'resume' },
    }}
  />
</Field>
```
