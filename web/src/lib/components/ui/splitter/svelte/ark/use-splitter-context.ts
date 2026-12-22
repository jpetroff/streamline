import type { Accessor } from "../../../_spark/svelte/ark/types.ts";
import { createContext } from "../../../_spark/svelte/ark/utils/create-context.ts";
import type { Api } from '../../common/zag/splitter/index.ts'
import type { PropTypes } from '../../../_spark/svelte/zag/index.ts'

export interface UseSplitterContext extends Accessor<Api<PropTypes>> {}

export const [SplitterProvider, useSplitterContext] = createContext<UseSplitterContext>({
  name: 'SplitterContext',
  hookName: 'useSplitterContext',
  providerName: '<SplitterProvider />',
})
