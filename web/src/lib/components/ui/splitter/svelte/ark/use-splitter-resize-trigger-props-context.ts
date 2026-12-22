import type { Accessor } from "../../../_spark/svelte/ark/types.ts";
import { createContext } from "../../../_spark/svelte/ark/utils/create-context.ts";
import type { ResizeTriggerProps } from '../../common/zag/splitter/index.ts'

export const [SplitterResizeTriggerPropsProvider, useSplitterResizeTriggerPropsContext] = createContext<
  Accessor<ResizeTriggerProps>
>({
  name: 'SplitterResizeTriggerPropsContext',
  hookName: 'useSplitterResizeTriggerPropsContext',
  providerName: '<SplitterResizeTriggerPropsProvider />',
})
