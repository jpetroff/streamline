# Download the content the user expects

Offer a named file whose contents match the current view.

- **ID** download-trigger
- **Context** A person exports notes or generated results.
- **Problem** Stale data or a mismatched file extension makes the downloaded artifact confusing.
- **Forces** Fast export competes with generating the current data at activation time.
- **Solution** Name the export action, prepare the intended data and download it with a matching filename and MIME type.
- **Components** `download-trigger` receives `fileName`, `mimeType` and `data`; the app owns data generation and any preparation state.
- **Rules** Must match the file extension to the content. Prefer a data function for values that must be fresh when activated.
- **Variations** Use a separate preparation action if the application must first finish a long-running export.
- **Relationships** Supports exporting results. See `guide pattern-button` and `guide pattern-progress`.
- **Verification** Change the source data, download, then inspect the filename, type and content for the current result.
