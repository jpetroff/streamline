# DateInput / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { parseDate } from '@internationalized/date'
  import { DateInput } from '$lib/components/ui/date-input'
  import { Field } from '$lib/components/ui/field'
</script>

<Field.Root>
  <Field.Label>Birth date</Field.Label>
  <DateInput.Root defaultValue={[parseDate('1990-06-15')]}>
    <DateInput.Control>
      <span aria-hidden="true">📅</span>
      <DateInput.SegmentGroup>
        <DateInput.SegmentContext>
          {#snippet render(segment)}<DateInput.Segment {segment} />{/snippet}
        </DateInput.SegmentContext>
      </DateInput.SegmentGroup>
    </DateInput.Control>
    <small>Used to confirm your age.</small>
    <DateInput.HiddenInput name="birthdate" />
  </DateInput.Root>
</Field.Root>
```
