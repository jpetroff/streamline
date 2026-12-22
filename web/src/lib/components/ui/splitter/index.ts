import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Splitter as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/splitter-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Splitter. Subcomponents remain available as Splitter.Root, etc. */
export interface SplitterProps {
  /**
   * Panels in order. `size` is the starting percentage; `minSize`/`maxSize` limit it. A resize
   * handle is placed between each pair.
   */
  panels: { id: string; content: Snippet; size?: number; minSize?: number; maxSize?: number }[]
  /** Accessible name prefix of each resize handle. */
  resizeLabel?: string
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** orientation, onResize, onResizeEnd and keyboardResizeBy. Panels and sizes come from panels. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children' | 'panels' | 'defaultSize'>
    /** Props shared by panels. */
    panel?: Omit<ComponentProps<typeof ComponentParts.Panel>, 'children' | 'id'>
    /** Props shared by resize handles. */
    resizeTrigger?: Omit<ComponentProps<typeof ComponentParts.ResizeTrigger>, 'children' | 'id'>
    /** Grip mark inside each handle. */
    resizeTriggerIndicator?: Omit<
      ComponentProps<typeof ComponentParts.ResizeTriggerIndicator>,
      'children'
    >
  }
}

/**
 * Editable markup lives in ./svelte/splitter-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/splitter
 * @example
 * <Splitter panels={[{ id: "nav", content: nav, size: 30 }, { id: "main", content: main, size: 70 }]} />
 */
export const Splitter = Object.assign(AssembledComponent, ComponentParts)
