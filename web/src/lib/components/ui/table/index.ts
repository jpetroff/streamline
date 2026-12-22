import './styles.css'
import type { ComponentProps, Snippet } from 'svelte'
import Composition from './svelte/composition.svelte'
import Container from './svelte/container.svelte'
import Root from './svelte/root.svelte'
import Caption from './svelte/caption.svelte'
import Header from './svelte/header.svelte'
import Body from './svelte/body.svelte'
import Footer from './svelte/footer.svelte'
import Row from './svelte/row.svelte'
import HeaderCell from './svelte/header-cell.svelte'
import Cell from './svelte/cell.svelte'

export type TableProps = ComponentProps<typeof Root> & {
  caption?: string | Snippet
  parts?: {
    container?: Omit<ComponentProps<typeof Container>, 'children'>
    root?: Omit<ComponentProps<typeof Root>, 'children'>
    caption?: Omit<ComponentProps<typeof Caption>, 'children'>
  }
}

export const Table = Object.assign(Composition, {
  Container,
  Root,
  Caption,
  Header,
  Body,
  Footer,
  Row,
  HeaderCell,
  Cell,
})
