# Select / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Select, createListCollection } from '$lib/components/ui/select'

  const timezones = createListCollection({
    items: [
      { value: 'Europe/Berlin', label: 'Berlin', offset: 'UTC+1' },
      { value: 'Europe/London', label: 'London', offset: 'UTC+0' },
      { value: 'America/New_York', label: 'New York', offset: 'UTC−5' },
    ],
  })
  import { Field } from '$lib/components/ui/field'
</script>

<Field.Root>
  <Field.Label>Time zone</Field.Label>
  <Select.Root collection={timezones} defaultValue={['Europe/Berlin']}>
    <Select.Control>
      <!-- Trigger and options are data-combo rows: leading, mid and trailing slots. -->
      <Select.Trigger data-combo="block">
        <span data-combo="mid"><Select.ValueText placeholder="Choose a time zone" /></span>
        <span data-combo="trailing"><Select.Indicator>⇅</Select.Indicator></span>
      </Select.Trigger>
    </Select.Control>
    <Select.Positioner>
      <Select.Content>
        {#each timezones.items as zone (zone.value)}
          <Select.Item item={zone} data-combo="block">
            <span data-combo="mid"><Select.ItemText>{zone.label}</Select.ItemText></span>
            <span data-combo="trailing">
              <!-- Extra markup per option: the UTC offset. -->
              <small>{zone.offset}</small>
              <Select.ItemIndicator>✓</Select.ItemIndicator>
            </span>
          </Select.Item>
        {/each}
      </Select.Content>
    </Select.Positioner>
    <Select.HiddenSelect name="timezone" />
  </Select.Root>
</Field.Root>
```
