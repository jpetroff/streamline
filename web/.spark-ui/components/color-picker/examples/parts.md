# ColorPicker / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { ColorPicker, parseColor } from '$lib/components/ui/color-picker'

  const brand = ['#2563eb', '#10b981', '#f59e0b', '#ef4444']
  import { Field } from '$lib/components/ui/field'
</script>

<Field.Root>
  <Field.Label>Accent color</Field.Label>
  <ColorPicker.Root defaultValue={parseColor('#2563eb')}>
    <ColorPicker.Control>
      <ColorPicker.Trigger>
        <ColorPicker.TransparencyGrid />
        <ColorPicker.ValueSwatch />
      </ColorPicker.Trigger>
      <ColorPicker.ChannelInput channel="hex" />
    </ColorPicker.Control>
    <ColorPicker.Positioner>
      <ColorPicker.Content>
        <!-- Hue slider and swatches only: no saturation area, no alpha. -->
        <ColorPicker.ChannelSlider channel="hue">
          <ColorPicker.ChannelSliderTrack />
          <ColorPicker.ChannelSliderThumb />
        </ColorPicker.ChannelSlider>
        <ColorPicker.SwatchGroup>
          {#each brand as color (color)}
            <ColorPicker.SwatchTrigger value={color}>
              <ColorPicker.Swatch value={color} />
            </ColorPicker.SwatchTrigger>
          {/each}
        </ColorPicker.SwatchGroup>
      </ColorPicker.Content>
    </ColorPicker.Positioner>
    <ColorPicker.HiddenInput name="accent" />
  </ColorPicker.Root>
</Field.Root>
```
