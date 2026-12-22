import { useEnvironmentContext } from "../../../_spark/svelte/ark/providers/environment/use-environment-context.ts";
import { useLocaleContext } from "../../../_spark/svelte/ark/providers/locale/use-locale-context.ts";
import type { Accessor } from "../../../_spark/svelte/ark/types.ts";
import type { Optional } from "../../../_spark/svelte/ark/types.ts";
import { type PropTypes, normalizeProps, useMachine } from '../../../_spark/svelte/zag/index.ts'
import * as toggleGroup from '../../common/zag/toggle-group/index.ts'
import { type MaybeFunction, runIfFn } from '../../../_spark/common/zag/utils/index.ts'

export interface UseToggleGroupProps extends Optional<Omit<toggleGroup.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseToggleGroupReturn extends Accessor<toggleGroup.Api<PropTypes>> {}

export const useToggleGroup = (props: MaybeFunction<UseToggleGroupProps> = {}): UseToggleGroupReturn => {
  const env = useEnvironmentContext()
  const locale = useLocaleContext()

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    return {
      dir: locale().dir,
      getRootNode: env().getRootNode,
      ...resolvedProps,
    }
  })

  const service = useMachine(toggleGroup.machine, () => machineProps)

  const api = $derived(toggleGroup.connect(service, normalizeProps))

  return () => api
}
