# ColorPicker parts

Pass overrides through `parts` on `ColorPicker`. Conditional parts render only when their content or option is enabled.

- `parts.root` → `ColorPicker.Root` — value/defaultValue (parseColor), format, onValueChange, open/defaultOpen, inline, disabled and name.
- `parts.control` → `ColorPicker.Control` — Row with the inputs and the trigger.
- `parts.channelInput` → `ColorPicker.ChannelInput` — Props shared by the hex and alpha inputs.
- `parts.trigger` → `ColorPicker.Trigger` — Swatch button props.
- `parts.positioner` → `ColorPicker.Positioner` — Positioning wrapper props; preserve functional positioning rules.
- `parts.content` → `ColorPicker.Content` — Panel props.
- `parts.area` → `ColorPicker.Area` — Saturation and lightness area props.
- `parts.channelSlider` → `ColorPicker.ChannelSlider` — Props shared by the hue and alpha sliders.
- `parts.swatchGroup` → `ColorPicker.SwatchGroup` — Preset row props.
- `parts.swatchTrigger` → `ColorPicker.SwatchTrigger` — Props shared by preset buttons.

## Custom composition

- `ColorPicker` exposes `Area`, `AreaBackground`, `AreaThumb`, `ChannelInput`, `ChannelSlider`, `ChannelSliderLabel`, `ChannelSliderThumb`, `ChannelSliderTrack`, `ChannelSliderValueText`, `Content`, `Context`, `Control`, `EyeDropperTrigger`, `FormatSelect`, `FormatTrigger`, `HiddenInput`, `Label`, `Positioner`, `Root`, `RootProvider`, `Swatch`, `SwatchGroup`, `SwatchIndicator`, `SwatchTrigger`, `TransparencyGrid`, `Trigger`, `ValueSwatch`, `ValueText`, `View`

Nesting in the parts example (layout wrappers omitted)

- `ColorPicker.Root` → `Control`, `Positioner`, `HiddenInput`
- `ColorPicker.Control` → `Trigger`, `ChannelInput`
- `ColorPicker.Trigger` → `TransparencyGrid`, `ValueSwatch`
- `ColorPicker.Positioner` → `Content`
- `ColorPicker.Content` → `ChannelSlider`, `SwatchGroup`
- `ColorPicker.ChannelSlider` → `ChannelSliderTrack`, `ChannelSliderThumb`
- `ColorPicker.SwatchGroup` → `SwatchTrigger`
- `ColorPicker.SwatchTrigger` → `Swatch`

Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.
