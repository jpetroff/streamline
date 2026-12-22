# Slider props

Check `SliderProps` in your installed `$lib/components/ui/slider` entry (index.ts) for the complete local API.

- `thumbs` — `number` — Number of thumbs; 2 makes a range. Match the length of parts.root.defaultValue.
- `marks` — `{ value: number; label?: string }[]` — Values that get a tick mark and a text label under the track.
- `showValue` — `boolean` — Shows the formatted value above the track, at its end.

## Parts

- `parts.root` — value/defaultValue (arrays), min, max, step, minStepsBetweenThumbs, orientation, onValueChange and name.
- `parts.valueText` — Formatted value props.
- `parts.control` — Pointer area around the track.
- `parts.track` — Track props.
- `parts.range` — Filled range props.
- `parts.thumb` — Props shared by thumbs; each index comes from thumbs.
- `parts.markerGroup` — Tick row props.
- `parts.marker` — Props shared by ticks; each value comes from marks.
