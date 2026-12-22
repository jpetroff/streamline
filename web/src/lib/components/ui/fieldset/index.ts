import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Fieldset as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/fieldset-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Fieldset. Subcomponents remain available as Fieldset.Root, etc. */
export interface FieldsetProps {
  /** Group caption. */
  legend: Snippet
  /** Supporting text under the group. */
  helperText?: Snippet
  /** Message shown while parts.root.invalid is true. */
  errorText?: Snippet
  /** Controls in the group, such as Field, Checkbox or RadioGroup. The legend names a RadioGroup or SegmentGroup inside. */
  children?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** invalid, disabled and native fieldset props. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Legend props. */
    legend?: Omit<ComponentProps<typeof ComponentParts.Legend>, 'children'>
    /** Helper text props. */
    helperText?: Omit<ComponentProps<typeof ComponentParts.HelperText>, 'children'>
    /** Error text props. */
    errorText?: Omit<ComponentProps<typeof ComponentParts.ErrorText>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/fieldset-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/fieldset
 * @example
 * <Fieldset>{#snippet legend()}Contact{/snippet}…</Fieldset>
 */
export const Fieldset = Object.assign(AssembledComponent, ComponentParts)
