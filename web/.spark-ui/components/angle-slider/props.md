# AngleSlider props

Check `AngleSliderProps` in your installed `$lib/components/ui/angle-slider` entry (index.ts) for the complete local API.

- `marks` — `number[]` — Angles, in degrees, that get a tick on the dial.

## Parts

- `parts.root` — value/defaultValue (degrees), step, onValueChange, onValueChangeEnd, disabled, readOnly and name.
- `parts.control` — Dial props.
- `parts.thumb` — Needle props.
- `parts.markerGroup` — Tick ring props.
- `parts.marker` — Props shared by ticks; each value comes from marks.
- `parts.valueText` — Formatted value props.
