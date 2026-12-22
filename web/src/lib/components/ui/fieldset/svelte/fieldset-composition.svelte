<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { FieldsetProps } from '../index.ts'
  import { Fieldset as ComponentParts } from './ark/index.ts'

  let { legend, helperText, errorText, children, parts = {} }: FieldsetProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Legend {...parts.legend}>{@render legend()}</ComponentParts.Legend>
  {@render children?.()}
  {#if helperText}<ComponentParts.HelperText {...parts.helperText}>{@render helperText()}</ComponentParts.HelperText>{/if}
  {#if errorText}<ComponentParts.ErrorText {...parts.errorText}>{@render errorText()}</ComponentParts.ErrorText>{/if}
</ComponentParts.Root>
