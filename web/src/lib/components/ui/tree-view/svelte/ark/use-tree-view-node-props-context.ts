import type { Accessor } from "../../../_spark/svelte/ark/types.ts";
import { createContext } from "../../../_spark/svelte/ark/utils/create-context.ts";
import type { NodeProps } from '../../common/zag/tree-view/index.ts'

export interface UseTreeViewNodePropsContext extends Accessor<NodeProps> {}

export const [TreeViewNodePropsProvider, useTreeViewNodePropsContext] = createContext<UseTreeViewNodePropsContext>({
  name: 'TreeViewNodePropsContext',
  hookName: 'useTreeViewNodePropsContext',
  providerName: '<TreeViewNodePropsProvider />',
})
