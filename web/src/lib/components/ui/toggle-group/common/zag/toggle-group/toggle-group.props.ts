import { createProps } from "../../../../_spark/common/zag/types/index.ts";
import { createSplitProps } from "../../../../_spark/common/zag/utils/index.ts";
import type { ItemProps } from "./toggle-group.types.ts";
import type { ToggleGroupProps } from "./toggle-group.types.ts";

export const props = createProps<ToggleGroupProps>()([
  "dir",
  "disabled",
  "getRootNode",
  "id",
  "ids",
  "loopFocus",
  "multiple",
  "onValueChange",
  "orientation",
  "rovingFocus",
  "value",
  "defaultValue",
  "deselectable",
])

export const splitProps = createSplitProps<Partial<ToggleGroupProps>>(props)

export const itemProps = createProps<ItemProps>()(["value", "disabled"])

export const splitItemProps = createSplitProps<ItemProps>(itemProps)
