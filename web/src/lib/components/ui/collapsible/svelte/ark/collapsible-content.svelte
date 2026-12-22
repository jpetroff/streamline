<script module lang="ts">
  import type { Assign } from "../../../_spark/svelte/ark/types.ts";
import type { HTMLProps } from "../../../_spark/svelte/ark/types.ts";
import type { PolymorphicProps } from "../../../_spark/svelte/ark/types.ts";
import type { RefAttribute } from "../../../_spark/svelte/ark/types.ts";

  export interface CollapsibleContentBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface CollapsibleContentProps extends Assign<HTMLProps<'div'>, CollapsibleContentBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '../../../_spark/svelte/zag/index.ts'
  import { default as Ark } from "../../../_spark/svelte/ark/components/factory/factory.svelte";
  import { useCollapsibleContext } from "./use-collapsible-context.ts";

  let { ref = $bindable(null), ...props }: CollapsibleContentProps = $props()

  const collapsible = useCollapsibleContext()
  const mergedProps = $derived(mergeProps(collapsible().getContentProps(), props))
</script>

{#if !collapsible().isUnmounted}
  <Ark as="div" bind:ref {...mergedProps} />
{/if}
