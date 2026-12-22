# RatingGroup / slots

Supply custom content.

```svelte
<script lang="ts">
  import { RatingGroup } from '$lib/components/ui/rating-group'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Rate <em>Spark UI</em>{/snippet}
  <RatingGroup parts={{ root: { defaultValue: 4 } }}>
    {#snippet icon()}✦{/snippet}
  </RatingGroup>
</Field>
```
