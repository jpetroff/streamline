# DatePicker / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { DatePicker, parseDate } from '$lib/components/ui/date-picker'
  import { Field } from '$lib/components/ui/field'
</script>

<Field.Root>
  <Field.Label>Delivery date</Field.Label>
  <DatePicker.Root defaultValue={[parseDate('2026-03-14')]}>
    <DatePicker.Control>
      <DatePicker.Input />
      <DatePicker.Trigger aria-label="Open calendar">
        {#snippet asChild(props)}
          <Button variant="outline" {...props()}>{#snippet icon()}📅{/snippet}</Button>
        {/snippet}
      </DatePicker.Trigger>
    </DatePicker.Control>
    <DatePicker.Positioner>
      <DatePicker.Content>
        <DatePicker.View view="day">
          <DatePicker.ViewControl>
            <DatePicker.PrevTrigger aria-label="Previous month">
              {#snippet asChild(props)}
                <Button variant="ghost" {...props()}>{#snippet icon()}‹{/snippet}</Button>
              {/snippet}
            </DatePicker.PrevTrigger>
            <DatePicker.RangeText />
            <DatePicker.NextTrigger aria-label="Next month">
              {#snippet asChild(props)}
                <Button variant="ghost" {...props()}>{#snippet icon()}›{/snippet}</Button>
              {/snippet}
            </DatePicker.NextTrigger>
          </DatePicker.ViewControl>
          <DatePicker.Context>
            {#snippet render(context)}
              {@const api = context()}
              <DatePicker.Table>
                <DatePicker.TableHead>
                  <DatePicker.TableRow>
                    {#each api.weekDays as day (day.long)}
                      <DatePicker.TableHeader>{day.narrow}</DatePicker.TableHeader>
                    {/each}
                  </DatePicker.TableRow>
                </DatePicker.TableHead>
                <DatePicker.TableBody>
                  {#each api.weeks as week, index (index)}
                    <DatePicker.TableRow>
                      {#each week as day (day.toString())}
                        <DatePicker.TableCell value={day}>
                          <DatePicker.TableCellTrigger>{day.day}</DatePicker.TableCellTrigger>
                        </DatePicker.TableCell>
                      {/each}
                    </DatePicker.TableRow>
                  {/each}
                </DatePicker.TableBody>
              </DatePicker.Table>
            {/snippet}
          </DatePicker.Context>
          <p>Deliveries arrive between 9:00 and 17:00.</p>
        </DatePicker.View>
      </DatePicker.Content>
    </DatePicker.Positioner>
  </DatePicker.Root>
</Field.Root>
```
