# Dialog / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { Dialog } from '$lib/components/ui/dialog'
</script>

<!-- The trigger is any element the snippet renders; it keeps its own look and gets the dialog behavior. -->
<Dialog>
  {#snippet trigger(props)}
    <Button variant="secondary" {...props()}>
      {#snippet icon()}🔔{/snippet}
      Notifications
    </Button>
  {/snippet}
  {#snippet title()}Notifications <small>(2 new)</small>{/snippet}
  {#snippet description()}Updates from your team.{/snippet}
  {#snippet closeLabel()}<strong>Mark all as read</strong>{/snippet}
  <ul>
    <li>Ada commented on “Release plan”</li>
    <li>Alan shared “Q3 roadmap”</li>
  </ul>
</Dialog>
```
