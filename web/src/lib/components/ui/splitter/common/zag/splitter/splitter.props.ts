import { createProps } from "../../../../_spark/common/zag/types/index.ts";
import { createSplitProps } from "../../../../_spark/common/zag/utils/index.ts";
import type { PanelProps } from "./splitter.types.ts";
import type { ResizeTriggerProps } from "./splitter.types.ts";
import type { SplitterProps } from "./splitter.types.ts";

export const props = createProps<SplitterProps>()([
  "dir",
  "getRootNode",
  "id",
  "ids",
  "onResize",
  "onResizeStart",
  "onResizeEnd",
  "onCollapse",
  "onExpand",
  "orientation",
  "size",
  "defaultSize",
  "panels",
  "keyboardResizeBy",
  "nonce",
  "registry",
])

export const splitProps = createSplitProps<Partial<SplitterProps>>(props)

export const panelProps = createProps<PanelProps>()(["id"])
export const splitPanelProps = createSplitProps<PanelProps>(panelProps)

export const resizeTriggerProps = createProps<ResizeTriggerProps>()(["disabled", "id"])
export const splitResizeTriggerProps = createSplitProps<ResizeTriggerProps>(resizeTriggerProps)
