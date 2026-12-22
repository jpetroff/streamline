# DownloadTrigger / basic

Minimal usage.

```svelte
<script lang="ts">
  import { DownloadTrigger } from '$lib/components/ui/download-trigger'
</script>

<DownloadTrigger fileName="notes.txt" mimeType="text/plain" data="Meeting notes">Save notes</DownloadTrigger>
```
