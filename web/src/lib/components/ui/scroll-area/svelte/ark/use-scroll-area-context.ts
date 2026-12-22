import type { Accessor } from "../../../_spark/svelte/ark/types.ts";
import type * as scrollArea from '../../common/zag/scroll-area/index.ts'
import type { PropTypes } from '../../../_spark/svelte/zag/index.ts'
import { createContext } from "../../../_spark/svelte/ark/utils/create-context.ts";

export interface UseScrollAreaContext extends Accessor<scrollArea.Api<PropTypes>> {}

export const [ScrollAreaProvider, useScrollAreaContext] = createContext<UseScrollAreaContext>({
  name: 'ScrollAreaContext',
  hookName: 'useScrollAreaContext',
  providerName: '<ScrollAreaProvider />',
})
