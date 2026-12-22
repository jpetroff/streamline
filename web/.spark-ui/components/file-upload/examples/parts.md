# FileUpload / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { FileUpload } from '$lib/components/ui/file-upload'
  import { Field } from '$lib/components/ui/field'
</script>

<Field.Root>
  <Field.Label>Product photos</Field.Label>
  <FileUpload.Root accept="image/*" maxFiles={3}>
    <FileUpload.Dropzone>
      <span aria-hidden="true">⇪</span>
      <p>Drop up to 3 images</p>
      <FileUpload.Trigger>
        {#snippet asChild(props)}<Button variant="outline" {...props()}>Choose images</Button>{/snippet}
      </FileUpload.Trigger>
    </FileUpload.Dropzone>
    <FileUpload.ItemGroup>
      <FileUpload.Context>
        {#snippet render(upload)}
          {#each upload().acceptedFiles as file (file.name)}
            <FileUpload.Item data-combo="block" {file}>
              <span data-combo="leading">
                <FileUpload.ItemPreview type="image/*">
                  <FileUpload.ItemPreviewImage />
                </FileUpload.ItemPreview>
              </span>
              <span data-combo="mid multiline">
                <FileUpload.ItemName />
                <FileUpload.ItemSizeText />
              </span>
              <span data-combo="trailing">
                <FileUpload.ItemDeleteTrigger aria-label={`Remove ${file.name}`}>
                  {#snippet asChild(props)}
                    <Button variant="inline" backdrop {...props()}>{#snippet icon()}🗑{/snippet}</Button>
                  {/snippet}
                </FileUpload.ItemDeleteTrigger>
              </span>
            </FileUpload.Item>
          {/each}
        {/snippet}
      </FileUpload.Context>
    </FileUpload.ItemGroup>
    <FileUpload.HiddenInput name="photos" />
  </FileUpload.Root>
</Field.Root>
```
