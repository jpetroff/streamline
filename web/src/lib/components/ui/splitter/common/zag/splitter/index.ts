export { anatomy } from "./splitter.anatomy.ts"
export { connect } from "./splitter.connect.ts"
export { machine } from "./splitter.machine.ts"
export * from "./splitter.props.ts"
export type {
  SplitterApi as Api,
  CursorState,
  DragState,
  ElementIds,
  ExpandCollapseDetails,
  SplitterItem as Item,
  KeyboardState,
  SplitterMachine as Machine,
  PanelData,
  PanelId,
  PanelItem,
  PanelProps,
  PanelResizeBehavior,
  PanelSize,
  SplitterProps as Props,
  ResizeDetails,
  ResizeEndDetails,
  ResizeEvent,
  ResizeTriggerId,
  ResizeTriggerItem,
  ResizeTriggerProps,
  ResizeTriggerState,
  SplitterService as Service,
} from "./splitter.types.ts"
export { getPanelLayout as layout } from "./utils/panel.ts"
export { registry } from "./utils/registry.ts"
export type { SplitterRegistryOptions, SplitterRegistry, HitAreaMargins } from "./utils/registry.ts"
