# ListItem usage

Use description for a second line. Let Menu or Select own selection, focus and activation. Set checked explicitly only for a static checkbox display.

For a custom list, place `<ListItem variant="header" label="Favorites" />` above the rows and `<ListItem.Divider />` between sections. In an interactive list, keep headers and dividers out of the selectable collection. The assembled Menu, Select, Combobox and Listbox accept `group` and `dividerBefore` on each item.

Check `ListItemProps` in your installed `$lib/components/ui/list-item` entry (index.ts) for the complete local API.

For the interaction pattern, responsibilities and verification, see `guide pattern-list-item`.

## Row actions

For a standalone list, pass a Menu in `actions`. Give the trigger a name that identifies the row. If the row also opens a file, put the link in `label` so the two controls are siblings. Keep buttons out of menu items and listbox options.

```svelte
<ListItem label={file.name}>
  {#snippet actions()}
    <Menu {items}>
      {#snippet trigger(props)}
        <Button {...props()} variant="inline" backdrop aria-label={`Actions for ${file.name}`}>
          {#snippet icon()}<IconDots />{/snippet}
        </Button>
      {/snippet}
    </Menu>
  {/snippet}
</ListItem>
```

To share one popup, wrap the list in `Menu.Root` and place a `Menu.Trigger` with a unique `value` in each row's `actions` slot. Render a single `Menu.Positioner` and `Menu.Content` after the list. Use `bind:triggerValue` on `Menu.Root` to identify the row when handling a selection.
