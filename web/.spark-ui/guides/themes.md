# Themes

Install spark-theme-default or spark-theme-modern from the configured registry. Import one theme globally from the installed components CSS directory so portals inherit the same tokens.

To make a project theme, copy a theme folder as a sibling and point the import at its `index.css`. Keep semantic roles in place and edit their values in `tokens.css`. Use `data-layout` for groups and `data-combo` for rows with icons, labels and actions. Modern derives layout padding from the row minimum and adds one list inset to the control radius for floating panels.

| File within the theme   | Purpose                                                    |
| ----------------------- | ---------------------------------------------------------- |
| `index.css`             | Cascade layer order and theme imports                      |
| `colors.css`            | Primitive color palette                                    |
| `tokens.css`            | Semantic colors, density, typography, and effects          |
| `base.css`              | Document typography and surfaces                           |
| `components/<name>.css` | Visual rules for each component, including Fieldset markup |
| `tailwind.css`          | Optional Tailwind v4 adapter                               |

## Dark tokens, surfaces, and density

Override semantic variables in application-owned CSS loaded after the theme. Use `tokens.css` to find the role for each override.

```css
:root {
  --color-background-action: var(--project-primary);
  --color-text-on-strong: var(--project-on-primary);
  --radius-control: 0.5rem;
}
```

When upgrading from the legacy `theme.css`, remove its imports and any code that toggles `.dark` on the document. Rename visual overrides by role. For example, `--spark-action` becomes `--color-background-action`, `--spark-focus` becomes `--color-outline-focus`, and `--spark-control-height` becomes `--size-row-min`. Existing Tailwind utilities such as `bg-spark-action` use the new variables through the adapter.

Use `data-spark-layer="0"` for a canvas, `"1"` for a panel, and `"2"` for a nested panel. Floating recipes default to layer `3`. Each layer paints a distinct surface, and translucent state fills respond to the surface behind them.

In `modern`, fields on layers 0 and 1 use layers 2 and 3 respectively. Fields on layer 2 use a lighter tint of layer 3. Fields on layer 3 use layer 2, including inside portalled overlays. The nearest `data-spark-layer` sets the colors. Use `data-spark-layer="0"` to reset a nested section. Focusing an editable input or textarea reveals its border without resizing the field. Hover and focus on adjacent actions leave the border transparent. Invalid fields keep their error edge. To extend this treatment, add the part that paints the box to the **Field surface** group in `patterns.css`. Keep sizing and inner controls separate.

Set `data-density="sm|default|lg"` on a document or subtree, or add the same word to its `data-layout` (for example `data-layout="outer column sm"`). Default density is `default`. Buttons with explicit `sm` and `lg` sizes use those profiles. Apply the subtree density to a portal mount outside that subtree so its controls match.
