# FocusTrap

Constrain keyboard focus while a region is active. Include a way to leave the region and restore focus.

```svelte
<script lang="ts">
  import { FocusTrap } from '$lib/components/ui/focus-trap'
</script>

<FocusTrap disabled={true}><button type="button">Continue</button></FocusTrap>
```

disabled suspends trapping. initialFocus, fallbackFocus and returnFocusOnDeactivate control focus transitions.

Registry item: `focus-trap-svelte`. See `guide installation` if missing.
