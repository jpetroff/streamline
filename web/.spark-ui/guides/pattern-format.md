# Read quantities in a shared locale

Present numbers and units in the conventions of the surrounding content.

- **ID** format
- **Context** People compare prices, sizes or elapsed time.
- **Problem** Inconsistent separators or missing units change how a value is understood.
- **Forces** Compact display competes with precision and locale expectations.
- **Solution** Choose the formatter for the value's meaning and share the locale across related displays.
- **Components** `format` exports `Format` for numbers and attached formatters such as `Byte` and `RelativeTime`. `locale` supplies shared locale; the app owns raw values and units.
- **Rules** Must preserve the raw value for calculations. Prefer explicit currency codes for money; avoid parsing formatted text back into data.
- **Variations** Show additional precision where rounding hides a meaningful difference.
- **Relationships** Supports result displays. See `guide pattern-locale` and `guide pattern-number-input`.
- **Verification** Change locale and verify separators, units and rounding remain correct for representative values.
