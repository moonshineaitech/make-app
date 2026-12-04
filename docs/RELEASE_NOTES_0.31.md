# Unsloppable.io 0.31 — smaller project archives

- New desktop exports use balanced gzip compression automatically. Export options offer faster creation and maximum compression, with a saved local preference and no project configuration.
- All profiles retain project files, dependency links and executable permissions. The existing archive/receiver format stays compatible; existing shared files require rebuilding to receive the new compression.
- The native creator, direct CLI and coding-tool CLI/MCP forward the selected profile. A manually configured older builder produces a clear warning if it does not report applying the request, while retaining the usable output file.
- Photographic layout updates are coalesced per animation frame and avoid unchanged style writes, correcting ResizeObserver feedback during resizing. All twenty Aero designs plus Classic retain their controls and artwork.
- Renderer acceptance waits for the actual native media/layout transition, retains strict overflow/contrast checks, and writes a failure record when a run fails so older passing results cannot be mistaken for current evidence.

One exact existing TypeScript project archive measured 356.9 MB at the previous fastest setting and 330.2 MB at balanced compression: 26.7 MB saved without omitting files. Maximum compression saved another 1.2 MB and took approximately twice as long as balanced in that controlled pass. [Measurements, format and scope](EXPORT_COMPRESSION.md).

This is a locally qualified unsigned Windows preview. The [0.30.1 five-platform draft](../qa/native-qualification-0.30.1.json) and its independently versioned Gumroad seller kit remain preserved. New 0.31 Mac/Linux native binaries, signing/notarization, physical-device acceptance and complete game/provider workflows remain separate gates.

The final Windows creator matched all 419 packaged source/artwork files and passed compact selection through the real UI, creation, rebuild, identity/data retention, download/open and window controls. All 21 designs passed the three profile choices, persisted preference, option contrast, narrow layouts and browser-error checks. Fresh private TypeScript and Godot exports passed their scoped startup checks with source fingerprints unchanged. The TypeScript export matched the verified balanced recompression byte-for-byte and retained data written by its older export in the same receiving profile. The real CLI also produced a compact Notes app that opened after relocation with its source fixture unavailable. [Exact scopes and measurements](../qa/export-compression-0.31.json).

A separate normal launch, without the direct-test hooks, kept the private TypeScript app window visible and responsive for 31 seconds. The owned test process was intentionally stopped afterward. This is bounded lifetime evidence, not complete application workflow validation.
