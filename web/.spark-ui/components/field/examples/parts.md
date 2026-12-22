# Field / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Field } from '$lib/components/ui/field'
  import { Textarea } from '$lib/components/ui/input'
</script>

<Field.Root required>
  <div style="display: flex; justify-content: space-between">
    <Field.Label>Bio <Field.RequiredIndicator /></Field.Label>
    <small>Markdown supported</small>
  </div>
  <Textarea rows={3} placeholder="Tell us about yourself" />
  <Field.HelperText>Shown on your public profile.</Field.HelperText>
  <Field.ErrorText>A bio is required.</Field.ErrorText>
</Field.Root>
```
