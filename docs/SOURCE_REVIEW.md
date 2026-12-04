# What went into this exported app?

Desktop exports contain files captured while creating the app. Editing the original project afterward does not update an exported EXE or app bundle automatically.

In 0.28, **Export → Your saved app** shows the creation-time source check. **Rebuild latest** re-inspects the selected project and creates a fresh output with its existing app identity. The earlier output is retained when using automatic save names. A user-selected overwrite still follows the native save dialog's overwrite choice.

When an updated desktop-runtime app opens an existing profile, it now discards the previous bundle's extracted-folder and workspace-recovery references before applying the newly verified bundle. Its app identity and recipient data remain in place. This prevents an obsolete source pointer from treating a rebuilt app as an unapproved mutable project; ordinary project-library approval checks still apply.

| Result | Meaning |
| --- | --- |
| No source changes detected during creation | The checked file metadata matched. Later edits still require a new export. |
| Source updated during creation | Files changed after the source snapshot was captured. The completed app is usable; rebuild to include newer edits. |
| Source check incomplete | The bounded check could not cover the entire tree. The app uses captured files; the check does not certify its freshness. |

If a change is detected before the initial snapshot is ready, creation stops before compiling that snapshot. The app explains that files are still changing and offers **Try creating again**. Let the coding tool finish saving first. Existing exported apps are retained.

## Scope and implementation

The check reads directory entries and file metadata only. It does not execute project code, request network access, read file contents for comparison or attach filenames to the receipt. It uses the export's secret/cache/output filters. File identities, sizes, high-resolution modification/change times and modes are compared; additions/removals are asserted only when the corresponding scan is complete. Linked targets are not traversed.

Each scan is capped at 20,000 entries and 1.5 seconds. Ordinary source folders are inspected before large dependency/build trees. Partial scans may establish that a tracked file changed, but cannot establish that the whole project stayed unchanged. Permission errors, links and scan limits produce an incomplete result. Cancellation remains cancellation.

The check is a best-effort creation-time notice, not a transactional filesystem snapshot, live watch, content signature, source-preservation certificate, application test or trust authorization. File edits that evade metadata changes are outside its guarantee. Web exports do not yet have this desktop source-review receipt.

Preparation still occurs in the existing temporary snapshot. Changes during compilation are reported without discarding a usable prepared app. Before/after snapshot-copy checks detect observed changes before compilation; existing archive checks also reject individual files changed during a read. Neither technique establishes application-level consistency for every concurrently edited project.

Only the status, counts, timestamps and known incomplete-check reasons are persisted in the generated descriptor and Recent apps. Older exports and saved receipts remain readable. A recorded result describes that creation, not the project's current state days later.
