# Styling

Component installs include the CSS required for positioning, overlay stacking, scrolling, and hidden content. Each public index imports its own `styles.css`, which loads that component's functional rules and the shared `styles/index.css` foundation. React and Svelte share the same CSS.

Style the stable .spark-* selectors or pass `class` to the appropriate part. Preserve data-state and ARIA attributes.

## Why `@layer` is plain CSS

`@layer` is a native CSS cascade feature, standardized in [CSS Cascading and Inheritance Level 5](https://www.w3.org/TR/css-cascade-5/#layering) and described by [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer). Browsers interpret it directly; it does not require Tailwind or a plugin. The default declaration names only Spark's own layers:

```css
@layer spark.tokens, spark.base, spark.components;
```

For normal declarations, later layers take priority over earlier ones. Normal unlayered application CSS takes priority over layered library styles. Sample selectors also use low specificity, making application overrides straightforward. The native `hidden` attribute and `.spark-hidden` use `display: none !important` deliberately: a recipe's grid/flex display must never reveal a closed overlay. Important declarations have different cascade precedence; treat these visibility rules as behavior invariants.

You can remove the layer wrappers if your project chooses another cascade strategy, but then selector specificity and source order decide overrides. Preserve the hiding rules and recheck overlays after changing that strategy.

## Optional Tailwind integration

Nothing in the default component setup imports Tailwind, uses utility classes, or loads the adapter. If your application already uses Tailwind v4, declare its layers and Spark's order **before any component CSS loads**:

```css
/* Your application's CSS entry. Configure Tailwind in your application build. */
@layer theme, base, spark.tokens, spark.base, spark.components, components, utilities;
@import 'tailwindcss';
@import '<components>/css/default/index.css';
@import '<components>/css/default/tailwind.css';
```

You can then add literal utility strings to `className` / `class` in the public wrappers, or through `parts`. Include those installed source files in your Tailwind source scanning. With this order, normal utilities override Spark's component layer. Utilities that reference Spark tokens use the selected theme's values or your own definitions. Tailwind's optional reset is the application's choice.
