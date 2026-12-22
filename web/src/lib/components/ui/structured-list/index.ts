import './styles.css'
import type { ComponentProps } from 'svelte'
import type { BlockProps } from './svelte/context.ts'
import Composition from './svelte/composition.svelte'
import Root from './svelte/root.svelte'
import Header from './svelte/header.svelte'
import HeaderCell from './svelte/header-cell.svelte'
import Body from './svelte/body.svelte'
import Row from './svelte/row.svelte'
import Cell from './svelte/cell.svelte'

export type { StructuredListColumn } from './common/columns.ts'
export type StructuredListCellProps = ComponentProps<typeof Cell>
export type StructuredListProps = ComponentProps<typeof Root> & {
  showHeader?: boolean
  parts?: {
    root?: Omit<BlockProps, 'children'>
    header?: Omit<BlockProps, 'children'>
    headerCell?: Omit<BlockProps, 'children'>
    body?: Omit<BlockProps, 'children'>
  }
}

export const StructuredList = Object.assign(Composition, {
  Root,
  Header,
  HeaderCell,
  Body,
  Row,
  Cell,
})
