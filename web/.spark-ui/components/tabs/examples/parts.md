# Tabs / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Tabs } from '$lib/components/ui/tabs'
</script>

<Tabs.Root defaultValue="overview">
  <div style="display: flex; align-items: center; justify-content: space-between">
    <Tabs.List aria-label="Project">
      <Tabs.Trigger value="overview" data-combo="block">
        <span data-combo="mid"><span>Overview</span></span>
      </Tabs.Trigger>
      <Tabs.Trigger value="activity" data-combo="block">
        <span data-combo="mid"><span>Activity</span></span>
        <mark data-combo="trailing">3</mark>
      </Tabs.Trigger>
      <Tabs.Indicator />
    </Tabs.List>
    <a href="#settings">Settings</a>
  </div>
  <Tabs.Content value="overview">Your project at a glance.</Tabs.Content>
  <Tabs.Content value="activity">Three new comments since yesterday.</Tabs.Content>
</Tabs.Root>
```
