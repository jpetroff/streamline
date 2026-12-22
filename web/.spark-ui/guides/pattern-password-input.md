# Review a concealed value without changing it

Let people reveal a password briefly while keeping its label and value stable.

- **ID** password-input
- **Context** A person enters or checks a password.
- **Problem** Concealed text hides typing mistakes, but an unexplained reveal control creates uncertainty.
- **Forces** Privacy competes with correction and password-manager support.
- **Solution** Label the field, select the appropriate autocomplete purpose and place a named visibility action beside the input.
- **Components** `field` labels `password-input`; its root manages visibility while the app owns form value and validation. Input-specific props belong to its input part.
- **Rules** Must name the visibility action. Prefer appropriate autocomplete; avoid clearing or changing the value when visibility changes.
- **Variations** Use ordinary `input` for values that do not need concealment.
- **Relationships** Supports credential entry. See `guide pattern-field` and `guide pattern-input`.
- **Verification** Type with a password manager and keyboard, toggle visibility, and confirm the value and focus remain intact.
