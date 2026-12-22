# NumberInput usage

Keep the editable value as a string. Configure step and formatOptions on parts.root. Read valueAsNumber in onValueChange and check for an empty or incomplete edit before committing.

Check `NumberInputProps` in your installed `$lib/components/ui/number-input` entry (index.ts) for the complete local API.

For the interaction pattern, responsibilities and verification, see `guide pattern-number-input`.
