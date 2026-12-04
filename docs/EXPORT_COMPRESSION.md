# Export compression

Desktop exports use **Balanced** compression automatically. You can keep clicking Create app as before; no project configuration is needed.

Open **Export → Compression** to choose:

| Choice | Purpose | gzip level |
| --- | --- | --- |
| Balanced, recommended | Balance download size and creation time | 6 |
| Faster creation | Spend less CPU time compressing | 1 |
| Maximum compression | Spend more time for a potentially smaller download | 9 |

The choice stays on this computer. It applies to the next desktop app you create or rebuild. Static web-folder exports are unchanged. Existing export filters for secret files and ignored generated outputs still apply equally to all profiles. Compression keeps the same filtered project contents; it does not prune dependencies or remove runtime assets. Rebuilding creates a new file and retains the existing app identity and saved-data location. It does not patch a file you already shared.

Already compressed images, videos and archives may shrink very little. Maximum compression is not a promise that every project becomes smaller, or that total creation time follows the compression level. Reading many dependency files can dominate creation time.

## Measurements

A controlled Windows measurement recompressed one existing private TypeScript application's exact archive, without preparing a new project snapshot:

| Profile | Project archive | Compression pass |
| --- | --- | --- |
| Previous fastest setting | 356,917,381 bytes | Baseline archive |
| Balanced | 330,184,549 bytes | 16.0 seconds |
| Maximum | 328,940,454 bytes | 32.3 seconds |

Balanced saved **26,732,832 bytes**, or **7.49% of this project archive**. Maximum saved another 1,244,095 bytes. The balanced and maximum results decompressed to the same bytes, and the original archive digest was checked before recompression. These are one payload's measurements on a development Windows host using Node 20.15.0; they are not universal savings or complete export-time estimates. The app receiver and executable wrapper remain additional parts of the final download.

## Coding tools

The complete matching CLI/MCP bundle supports the same option:

```sh
make-app make ./my-project --compression compact
make-app make ./my-project --compression fast
```

For the MCP `make_executable` tool, pass `compression: "balanced"`, `"fast"` or `"compact"`. Only `path` is required; the default is balanced. JSON results include `compressionRequested` and `compressionApplied`. If an externally configured older builder does not report applying the choice, the integration returns an explicit warning and preserves the created file.

The converter's direct command accepts `--compression=compact` alongside `--make-executable` and an absolute `--output` path. Choose an output outside the source project.

## Format and verification

The archive keeps the existing gzip stream, `MAKEAPP-BUNDLE-1` entry format, file hashes, safe relative paths, executable permissions and dependency links. Compression profiles add `compressionProfile` and `compressionLevel` descriptor fields; older descriptors without those fields remain readable. Runtime verification and extraction still use the actual archive bytes and digest.

Regression checks compare the decompressed entry stream across all three profiles, restore binary assets and internal links, retain executable modes on POSIX, and reject invalid profile values before producing an output. The actual renderer checks all three choices, persisted preferences, option contrast and responsive dialogs across twenty Aero designs plus Classic. Native and real-project evidence is separately scoped in [the compression qualification record](../qa/export-compression-0.31.json).

The 0.31 Windows preview is checked locally. New 0.31 Mac/Linux binaries, publisher signing, physical devices and complete real-app workflows remain separate qualification gates. The independently frozen 0.30.1 cross-platform release and Gumroad kit are preserved.

The optional Windows coding-tool bundle includes its own Node and matching converter. Its default builder created a fast-compressed app with global Node removed from PATH; that app opened after relocation with its original fixture unavailable. Compact was checked through the source CLI and native creator; balanced was checked on the two private real projects. Bundle manifests, all 1,351 archive members and ZIP CRCs passed. The Connect/Install launchers are prepared for manual use; no host settings were changed by these checks.

Version 0.31.1 also improves [file-reading throughput and output preservation](EXPORT_RELIABILITY.md), independently of the selected compression profile. Its separate evidence records the actual current Windows converter and real-project export timings.
