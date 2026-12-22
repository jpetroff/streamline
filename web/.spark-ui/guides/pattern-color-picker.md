# Choose a reusable visual accent

Let people select an accent while seeing both the color and its value.

- **ID** color-picker
- **Context** A person customizes a theme or graphic.
- **Problem** A color swatch alone is difficult to reproduce or distinguish without color perception.
- **Forces** Visual exploration competes with precise entry and supported transparency.
- **Solution** Place a labeled picker near the preview, offer useful swatches and show a text representation of the chosen color.
- **Components** `field` names `color-picker`; the app supplies `swatches` and owns the selected root value and preview.
- **Rules** Must retain a text entry route. Prefer `showAlpha={false}` when the destination cannot preserve transparency.
- **Variations** Use a fixed palette when only approved colors are valid.
- **Relationships** Supports visual customization. See `guide pattern-angle-slider` and `guide themes`.
- **Verification** Choose by swatch, text and keyboard controls; confirm the preview and stored color agree, including alpha policy.
