import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { ToggleGroup as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/toggle-group-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled ToggleGroup. Subcomponents remain available as ToggleGroup.Root, etc. */
export interface ToggleGroupProps {
  /** Accessible name for the group. */
  label: string
  /**
   * Unique values and labels. `icon` renders in the shared icon slot; `iconOnly` hides the label
   * visually (it stays the accessible name and tooltip) and makes the item square.
   */
  items: { value: string; label: string; disabled?: boolean; icon?: Snippet; iconOnly?: boolean }[]
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue, multiple, deselectable, onValueChange, orientation and disabled. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children' | 'aria-label'>
    /** Props shared by items; value and disabled come from items. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'value' | 'disabled'>
  }
}

/**
 * Editable markup lives in ./svelte/toggle-group-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/toggle-group
 * @example
 * <ToggleGroup label="Text alignment" items={[{ value: "left", label: "Left" }]} />
 */
export const ToggleGroup = Object.assign(AssembledComponent, ComponentParts)
