# DownloadTrigger

Download generated content when activated. Choose a file extension that matches the MIME type.

```svelte
<script lang="ts">
  import { DownloadTrigger } from '$lib/components/ui/download-trigger'
</script>

<DownloadTrigger fileName="notes.txt" mimeType="text/plain" data="Meeting notes">Save notes</DownloadTrigger>
```

fileName, mimeType and data are required. data can be a string, Blob, File or a function that supplies it.

Registry item: `download-trigger-svelte`. See `guide installation` if missing.
