import { getContext, setContext } from 'svelte'
import type { HTMLAttributes } from 'svelte/elements'
import type { Columns } from '../common/columns.ts'

export type BlockProps = HTMLAttributes<HTMLDivElement> & { ref?: HTMLDivElement | null }

const context = Symbol('structured-list')
export const setColumns = (read: () => Columns) => setContext(context, read)
export const getColumns = () => getContext<() => Columns>(context)
