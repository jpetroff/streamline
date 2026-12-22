# Review attachments before sending them

Let people add files and correct their selection before submission.

- **ID** file-upload
- **Context** A person attaches documents to a form.
- **Problem** A drop-only interface excludes some users and unclear rejection hides missing attachments.
- **Forces** Convenient selection competes with file restrictions and deliberate submission.
- **Solution** Offer browsing beside dropping, list selected files and explain rejected files near the chooser.
- **Components** `file-upload` supplies the dropzone, trigger, hidden input and removable list. The app sets root limits and owns upload requests and server validation.
- **Rules** Must retain the native input and name removal actions. Prefer visible rejection feedback; avoid treating file selection as upload completion.
- **Variations** Show `progress` when transferring large files.
- **Relationships** Supports attachment submission. See `guide pattern-progress` and `guide pattern-field`.
- **Verification** Browse by keyboard, select accepted and rejected files, remove one and verify only intended files are submitted.
