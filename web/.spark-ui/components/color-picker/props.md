# ColorPicker props

Check `ColorPickerProps` in your installed `$lib/components/ui/color-picker` entry (index.ts) for the complete local API.

- `swatches` — `string[]` — Preset colors, as CSS color strings, shown under the sliders.
- `showAlpha` — `boolean` — Adds the opacity slider and input.

## Parts

- `parts.root` — value/defaultValue (parseColor), format, onValueChange, open/defaultOpen, inline, disabled and name.
- `parts.control` — Row with the inputs and the trigger.
- `parts.channelInput` — Props shared by the hex and alpha inputs.
- `parts.trigger` — Swatch button props.
- `parts.positioner` — Positioning wrapper props; preserve functional positioning rules.
- `parts.content` — Panel props.
- `parts.area` — Saturation and lightness area props.
- `parts.channelSlider` — Props shared by the hue and alpha sliders.
- `parts.swatchGroup` — Preset row props.
- `parts.swatchTrigger` — Props shared by preset buttons.
