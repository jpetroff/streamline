# Keep a language region internally consistent

Give related controls and formatted values a shared locale and direction.

- **ID** locale
- **Context** A page presents content for a language region.
- **Problem** Mixed number, date and direction conventions make the interface harder to interpret.
- **Forces** Shared defaults compete with local exceptions and mixed-language content.
- **Solution** Wrap the relevant subtree in a locale provider and set the content's language and direction deliberately.
- **Components** `locale` exports `LocaleProvider`; descendants consume its locale context. The app owns translations and document or region language attributes.
- **Rules** Must keep language attributes and visual direction appropriate to the content. Prefer one provider per consistent region; avoid assuming locale translates application text.
- **Variations** Nest a provider for a region that intentionally follows different conventions.
- **Relationships** Supports localization. See `guide pattern-format` and `guide pattern-date-input`.
- **Verification** Switch between left-to-right and right-to-left locales and verify formatting, labels and keyboard behavior.
