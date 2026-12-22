# Scan rich rows without competing controls

Align row content while leaving interaction to the containing widget.

- **ID** list-item
- **Context** People scan options with icons, descriptions and shortcuts.
- **Problem** Independent click handlers and focus targets inside a row can conflict with its menu or selection behavior.
- **Forces** Rich detail competes with predictable keyboard interaction.
- **Solution** Arrange leading content, primary text, description and trailing detail within the owning option or action.
- **Components** `list-item` supplies display structure; `menu`, `select` or `listbox` owns focus and activation. The app supplies labels and any meaningful action.
- **Rules** Must keep the interaction owner clear. Prefer short primary labels; avoid adding an independent row handler that bypasses the containing primitive.
- **Variations** Use a plain display row when no interaction is required.
- **Relationships** Supports option scanning. See `guide pattern-menu` and `guide pattern-listbox`.
- **Verification** Navigate the containing widget and confirm each row has one coherent name and activation path.
