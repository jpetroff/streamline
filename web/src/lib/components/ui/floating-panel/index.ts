import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { FloatingPanel as ComponentParts } from './svelte/ark/index.ts'
import type { PropsFn } from '../_spark/svelte/ark/types.ts'
import AssembledComponent from './svelte/floating-panel-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled FloatingPanel. Subcomponents remain available as FloatingPanel.Root, etc. */
export interface FloatingPanelProps {
  /** Accessible panel title. */
  title: Snippet
  /**
   * What opens the panel. A snippet renders your own element, such as Button, as the trigger
   * and keeps all of its look: spread the props it receives onto one focusable element,
   * {#snippet trigger(props)}<Button {...props()}>Open notes</Button>{/snippet}. A string
   * renders as plain text in a native button.
   */
  trigger: string | Snippet<[PropsFn<'button'>]>
  /** Label of the close Button (variant="ghost", size="sm") in the header; defaults to Close. */
  closeLabel?: Snippet
  /** Panel body content. */
  children?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Open/defaultOpen, defaultPosition, defaultSize, stage and callbacks. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Trigger props, merged into the element the trigger snippet renders. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children' | 'asChild'>
    /** Floating positioning props. */
    positioner?: Omit<ComponentProps<typeof ComponentParts.Positioner>, 'children'>
    /** Panel surface props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Draggable header props. */
    dragTrigger?: Omit<ComponentProps<typeof ComponentParts.DragTrigger>, 'children'>
    /** Header layout props. */
    header?: Omit<ComponentProps<typeof ComponentParts.Header>, 'children'>
    /** Accessible title props. */
    title?: Omit<ComponentProps<typeof ComponentParts.Title>, 'children'>
    /** Window control group props. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Close trigger props, merged into its Button. */
    closeTrigger?: Omit<ComponentProps<typeof ComponentParts.CloseTrigger>, 'children' | 'asChild'>
    /** Body layout props. */
    body?: Omit<ComponentProps<typeof ComponentParts.Body>, 'children'>
    /** Bottom-right resize handle props. */
    resizeTrigger?: Omit<ComponentProps<typeof ComponentParts.ResizeTrigger>, 'children' | 'axis'>
  }
}

/**
 * Editable markup lives in ./svelte/floating-panel-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/floating-panel
 * @example
 * <FloatingPanel trigger="Open notes">{#snippet title()}Notes{/snippet}<p>Drag the header to move this panel.</p></FloatingPanel>
 * <FloatingPanel>
 *   {#snippet trigger(props)}<Button variant="outline" {...props()}>Open notes</Button>{/snippet}
 *   {#snippet title()}Notes{/snippet}
 * </FloatingPanel>
 */
export const FloatingPanel = Object.assign(AssembledComponent, ComponentParts)
