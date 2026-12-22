import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Field as FieldParts } from '../field/svelte/ark/index.ts'
import InputControl, { type InputControlProps } from './svelte/input-control.svelte'
import InputSlot, { type InputSlotProps } from './svelte/input-slot.svelte'
import InputComponent from './svelte/input-composition.svelte'
import TextareaComponent from './svelte/textarea-composition.svelte'
import NativeSelectComponent from './svelte/native-select-composition.svelte'
export { InputControl, type InputControlProps, InputSlot, type InputSlotProps }

/**
 * Native text controls drawn inside a control box with optional icons. They carry no label:
 * wrap them in Field, which names them and connects helper and error text, or pass aria-label.
 * Inside a Field they take their id, aria-describedby and the required, invalid, disabled and
 * read-only states from the field context.
 * Add application classes through `class` and `parts`.
 * For ordinary CSS, target the stable .spark-* selectors or install the Spark theme.
 */
interface ControlSlots {
  /** Leading icon inside the control box, rendered in the shared icon slot. */
  startIcon?: Snippet
  /** Trailing icon inside the control box, rendered in the shared icon slot. */
  endIcon?: Snippet
  /** Extra items after the native control inside the box, such as an action button. */
  endSlot?: Snippet
  /** Props for the nested primitives. */
  parts?: {
    /** Box around the native control and its icons; it shows focus with :focus-within. */
    control?: Omit<InputControlProps, 'children'>
  }
}

/** Single-line text input. Every native input prop goes to the input element. */
export interface InputProps
  extends Omit<ComponentProps<typeof FieldParts.Input>, 'children'>, ControlSlots {
  /**
   * Show an inline clear button while the input has a value. It sets the value to '' through
   * the native setter and dispatches an `input` event, so bound values and form libraries see
   * an ordinary edit, then focuses the input. Hidden while disabled or read-only.
   */
  clearable?: boolean
  /** Accessible name and tooltip of the clear button. */
  clearLabel?: string
  /** Clear button icon. Defaults to the Tabler `x` icon. */
  clearIcon?: Snippet
}

/**
 * Multi-line text input. Every native textarea prop goes to the textarea element. The textarea
 * holds the box's padding, so its scrollbar and resize handle touch the border on every side
 * without a slot. Slots sit around it: start and end beside the first line, top and bottom
 * across the whole box.
 */
export interface TextareaProps
  extends
    Omit<ComponentProps<typeof FieldParts.Textarea>, 'children'>,
    Omit<ControlSlots, 'parts'> {
  /** Items before the text, after startIcon. */
  startSlot?: Snippet
  /** Items after the text, after endIcon, such as an action button. */
  endSlot?: Snippet
  /** Row above the text, such as a toolbar or attachments. */
  topSlot?: Snippet
  /** Row below the text, such as actions or a character count. */
  bottomSlot?: Snippet
  /** Props for the nested primitives. */
  parts?: ControlSlots['parts'] & {
    /** Column holding startIcon and startSlot. */
    startSlot?: TextareaSlotProps
    /** Column holding endIcon and endSlot. */
    endSlot?: TextareaSlotProps
    /** Row holding topSlot. */
    topSlot?: TextareaSlotProps
    /** Row holding bottomSlot. */
    bottomSlot?: TextareaSlotProps
  }
}

type TextareaSlotProps = Omit<InputSlotProps, 'children' | 'side'>

/** Native select. Its children are the option elements. */
export interface NativeSelectProps extends ComponentProps<typeof FieldParts.Select>, ControlSlots {}

/**
 * Assembled text input. Editable markup lives in ./svelte/input-composition.svelte.
 * bind:value and bind:ref reach the native input.
 * @example
 * <Field>{#snippet label()}Email{/snippet}<Input type="email" name="email" /></Field>
 */
export const Input = Object.assign(InputComponent, {
  /** Box around the native control and its icons. */
  Control: InputControl,
  /** The bare native input, bound to the surrounding field. */
  Native: FieldParts.Input,
})

/**
 * Assembled multi-line input. The box grows with the textarea; icons stay beside the first line.
 * @example
 * <Field>{#snippet label()}Bio{/snippet}<Textarea rows={3} /></Field>
 * <Textarea aria-label="Message">{#snippet bottomSlot()}0/200{/snippet}</Textarea>
 */
export const Textarea = Object.assign(TextareaComponent, {
  Control: InputControl,
  Native: FieldParts.Textarea,
  /** Area on one side of the textarea, inside the box. */
  Slot: InputSlot,
})

/**
 * Assembled native select. Use Select for a styled popup listbox.
 * @example
 * <NativeSelect value="fi"><option value="fi">Finland</option></NativeSelect>
 */
export const NativeSelect = Object.assign(NativeSelectComponent, {
  Control: InputControl,
  Native: FieldParts.Select,
})
