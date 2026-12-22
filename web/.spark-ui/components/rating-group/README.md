# RatingGroup

Capture a rating. Describe the scale and expose the selected value independently of the icon.

```svelte
<script lang="ts">
  import { RatingGroup } from '$lib/components/ui/rating-group'
  import { Field } from '$lib/components/ui/field'
</script>

<Field>
  {#snippet label()}Difficulty{/snippet}
  <RatingGroup parts={{ root: { count: 5 } }} />
</Field>
```

The wrapper renders rating items and a hidden form control.

Registry item: `rating-group-svelte`. See `guide installation` if missing.
