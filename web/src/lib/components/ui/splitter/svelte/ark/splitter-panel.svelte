<script module lang="ts">
  import type { Assign } from "../../../_spark/svelte/ark/types.ts";
import type { HTMLProps } from "../../../_spark/svelte/ark/types.ts";
import type { PolymorphicProps } from "../../../_spark/svelte/ark/types.ts";
import type { RefAttribute } from "../../../_spark/svelte/ark/types.ts";
  import type { PanelProps } from '../../common/zag/splitter/index.ts'

  export interface SplitterPanelBaseProps extends PanelProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface SplitterPanelProps extends Assign<HTMLProps<'div'>, SplitterPanelBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from "../../../_spark/svelte/ark/utils/create-split-props.ts";
  import { mergeProps } from '../../../_spark/svelte/zag/index.ts'
  import { default as Ark } from "../../../_spark/svelte/ark/components/factory/factory.svelte";
  import { useSplitterContext } from "./use-splitter-context.ts";

  let { ref = $bindable(null), ...props }: SplitterPanelProps = $props()

  const [splitterPanelProps, localProps] = $derived(createSplitProps<PanelProps>()(props, ['id']))

  const splitter = useSplitterContext()
  const mergedProps = $derived(mergeProps(splitter().getPanelProps(splitterPanelProps), localProps))
</script>

<Ark as="div" bind:ref {...mergedProps} />
