<script lang="ts" module>
  import type { Assign } from "../../../_spark/svelte/ark/types.ts";
import type { HTMLProps } from "../../../_spark/svelte/ark/types.ts";
import type { PolymorphicProps } from "../../../_spark/svelte/ark/types.ts";
import type { RefAttribute } from "../../../_spark/svelte/ark/types.ts";
  import type { StageTriggerProps } from '../../common/zag/floating-panel/index.ts'

  export interface FloatingPanelStageTriggerBaseProps
    extends StageTriggerProps, PolymorphicProps<'button'>, RefAttribute {}
  export interface FloatingPanelStageTriggerProps extends Assign<
    HTMLProps<'button'>,
    FloatingPanelStageTriggerBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '../../../_spark/svelte/zag/index.ts'
  import { default as Ark } from "../../../_spark/svelte/ark/components/factory/factory.svelte";
  import { useFloatingPanelContext } from "./use-floating-panel-context.ts";

  let { ref = $bindable(null), stage, ...props }: FloatingPanelStageTriggerProps = $props()

  const floatingPanel = useFloatingPanelContext()
  const mergedProps = $derived(mergeProps(floatingPanel().getStageTriggerProps({ stage }), props))
</script>

<Ark as="button" bind:ref {...mergedProps} />
