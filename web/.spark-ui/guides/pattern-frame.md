# Preview content in its own document

Keep a separate-document preview readable and correctly styled.

- **ID** frame
- **Context** A person previews an embedded page or print layout.
- **Problem** Parent document styles and DOM assumptions do not automatically describe the framed content.
- **Forces** Visual isolation competes with consistent theming and focus access.
- **Solution** Give the frame a meaningful title, supply its document styles and coordinate work that depends on mounting.
- **Components** `frame` hosts children and optional head content; the app supplies title, styles and lifecycle handling. `environment` can scope controls to the child document.
- **Rules** Must title the frame. Prefer explicit frame styles; avoid assuming the outer page's stylesheet will apply inside it.
- **Variations** Use normal page content when a separate document provides no useful isolation.
- **Relationships** Supports previews. See `guide pattern-environment` and `guide pattern-portal`.
- **Verification** Enter and leave the frame by keyboard; verify its title, styling and mounted interactions.
