---
name: spark-ui-patterns
description: Specify reusable Spark UI usage patterns and design rules connecting components in real interfaces. Use for pattern authoring, reviewing combinations or recording project conventions.
---

# Write a connected pattern

Use Christopher Alexander's pattern language approach from _The Timeless Way of Building_. Start with a recurring human problem in a particular context. Describe the relationships that resolve competing needs while allowing different implementations. Connect the result to larger user tasks and smaller supporting patterns.

One Markdown document per decision. In a configured app, save requested patterns as `.spark-ui/guides/pattern-<id>.md`, discoverable through `guides`, `search` and `guide pattern-<id>`. Use stable lowercase kebab-case IDs. Reference published neighbors by guide ID and components by slug. Follow only the connections needed for the current task.

In Spark UI, maintain shared patterns as plain Markdown at `packages/llm/docs/shared/guides/pattern-<id>.md`. The build packages each pattern for both frameworks. Use a component slug as the ID for its catalog pattern and verify framework-specific syntax in the matching component Markdown.

## Format

```md
# <Name>

<One sentence naming the situation and intended outcome.>

- **ID** <stable-id>
- **Context** Who is doing what, and when this applies.
- **Problem** What breaks for the user.
- **Forces** Competing needs that shape the choice.
- **Solution** Arrange the interaction in the order the user experiences it.
- **Components** Component slug → responsibility, containment, state and event handoffs.
- **Rules** Must for invariants, prefer for recommendations, avoid for known failures.
- **Variations** When to adapt or choose another approach.
- **Relationships** Larger task, supporting patterns, alternatives and relevant guides.
- **Verification** Observable behavior that shows the problem is resolved.
```

Verify API facts in the installed source or a focused `component`, `usage` or `parts` query. Mark project preferences as such. Explain why a rule matters. Skip empty relationships and avoid links to nonexistent documents.

## Illustrative example

# Correct a field in place

Help a person fix a rejected value without losing the rest of the form.

- **ID** inline-field-correction
- **Context** A form can identify the field responsible for a failed validation.
- **Problem** A general failure message leaves the person searching for what to change.
- **Forces** Give timely feedback while allowing unfinished input.
- **Solution** Keep the value visible. Show the correction beside the labeled control after validation. Clear the error when the value passes.
- **Components** `field` wraps `input`. The form owns the value and error. Pass the label, errorText and parts.root.invalid to Field. Pass the form name to Input.
- **Rules** Keep the label and error associated with the control. Prefer a specific correction. Avoid relying on color alone.
- **Variations** After a long form fails, add a summary linking to affected controls.
- **Relationships** Supports form submission. See `guide accessibility` and `usage field`.
- **Verification** Keyboard users can reach the control, identify the error, correct it and resubmit without losing other values.
