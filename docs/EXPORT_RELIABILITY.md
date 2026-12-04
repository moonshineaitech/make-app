# Export speed and file preservation

Click **Create app** as usual. Version 0.31.1 improves how project files are read and how finished files are saved; there is no new setup or project configuration.

## What changes

The archive writer reads up to eight small files ahead, then writes them in the original sorted order. It combines small headers and file contents into larger chunks before compression. Larger files remain streamed. Prefetched file buffers are limited to 2 MiB, plus bounded archive and stream buffers; total application memory also includes the runtime and directory metadata.

The compression choices stay the same: **Balanced**, **Faster creation**, and **Maximum compression**. Existing secret-file and generated-output filters still apply. No new dependency pruning is introduced. The archive format, entry ordering, file contents, dependency links and executable modes remain compatible.

The writer checks each source file after reading it. A file that changes size, timestamp, identity or executable bits causes creation to fail rather than silently publishing an inconsistent export. This is a consistency check, not an operating-system filesystem snapshot; avoid editing or rebuilding a project during export.

## Existing files and cancellation

- A failed exclusive archive open preserves the file already at that path. Cleanup checks ownership before removing a partial archive.
- Export and download temporary files live in new private staging folders. Cleanup removes only that operation's staging folder.
- Creating an app without explicit overwrite permission publishes exclusively. If another operation finishes at the same path first, its file is preserved and you can choose another name.
- Download uses a fresh local filename. A completed download is kept if cancellation arrives after the final copy has committed; the app reports completion. Earlier cancellation removes staging data and preserves the original app.

The normal creator chooses a fresh output filename. Explicit CLI overwrite requests retain their existing meaning. On filesystems without hard links, exclusive-copy publication is used; it preserves existing destination files but does not guarantee an atomic visible copy during a system crash. Publisher signing, filesystem durability under sudden power loss and cloud-sync behavior require separate qualification.

## Technical results

Creation results expose `archivePackingMs` and `archiveReadConcurrency`. The embedded bundle descriptor includes `packingMs` and `readConcurrency`; older descriptors remain readable. Packing time covers archive writing and its digest verification, rather than the entire dependency preparation, runtime assembly or first launch.

Performance depends on project contents, storage, antivirus activity and other work on the computer. Subtree benchmarks must not be interpreted as whole-app export speed. [Compression measurements](EXPORT_COMPRESSION.md) cover the separate effect of gzip profiles.

Current Windows qualification and bounded real-project measurements are recorded in [the 0.31.1 evidence](../qa/export-reliability-0.31.1.json). Mac/Linux native binaries and physical-device workflows are separate checks.
