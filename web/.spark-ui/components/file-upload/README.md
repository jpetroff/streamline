# FileUpload

Accept files by dropping or browsing. Keep the native input and name each file removal action.

```svelte
<script lang="ts">
  import { FileUpload } from '$lib/components/ui/file-upload'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Attachment{/snippet}
  <FileUpload trigger="Browse" />
</Field>
```

Includes a dropzone, file picker, hidden input and file list.

Registry item: `file-upload-svelte`. See `guide installation` if missing.
