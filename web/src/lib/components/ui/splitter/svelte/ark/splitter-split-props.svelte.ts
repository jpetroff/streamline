import { createSplitProps } from "../../../_spark/svelte/ark/utils/create-split-props.ts";
import type { UseSplitterProps } from "./use-splitter.svelte.ts";

export function splitSplitterProps<T extends UseSplitterProps>(props: T) {
  return createSplitProps<UseSplitterProps>()(props, [
    'defaultSize',
    'id',
    'ids',
    'keyboardResizeBy',
    'nonce',
    'onCollapse',
    'onExpand',
    'onResize',
    'onResizeEnd',
    'onResizeStart',
    'orientation',
    'panels',
    'registry',
    'size',
  ])
}
