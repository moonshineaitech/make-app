# Unsloppable.io 0.31.1 — faster reads and safer exports

- Create app now reads up to eight small files ahead and batches archive writes automatically. Large assets remain streamed. No project configuration, new dependency pruning or archive-format migration is needed.
- A failed archive open preserves an existing destination. Export and download staging use private folders. Exclusive publication preserves another operation’s finished file. A cancellation arriving after a download commits keeps the complete download and reports success.
- Creation results now include archive packing time and read concurrency, separating that phase from setup and runtime assembly.

A warm dependency-subtree comparison alternated the new and previous writers twice each, after the owned build had stopped. Mean time was 3.0 seconds before and 1.3 seconds after (about 2.3× for this specific workload). All four archives were byte-identical. This does not establish whole-app export speed. An earlier overlapping-build sample is retained locally and excluded from this comparison.

The actual packaged Windows converter created fresh private TypeScript and Godot apps. Export time was 137.4 seconds for the TypeScript project (122.1 seconds packing) and 53.9 seconds for Godot (4.7 seconds packing). Source fingerprints stayed unchanged. The built-in metadata comparison is separately bounded; an incomplete comparison remains labeled unknown rather than unchanged. Scoped opening checks passed, and a same-profile old-to-new TypeScript launch retained saved data. These checks do not validate complete scientific workflows, authenticated providers or gameplay.

The native creator passed create, rebuild, download/reuse, open, window controls and identity/data retention, with all 419 packaged source/assets matched. The complete optional Windows coding-tool bundle created and opened a relocated app with its fixture source unavailable and global Node absent from PATH. Local tests: 221 passed, one platform skip; 22 integration tests passed. The interface is unchanged from the 0.31 twenty-Aero-plus-Classic qualification; the all-design suite was not repeated for this archive-only patch.

The TypeScript archive matched its previous 0.31.0 payload exactly. A read-only comparison of the two generated Godot archives found a change only in the rebuilt game executable (16 uncompressed bytes smaller); the other seven entry records matched. The Godot result is a fresh engine build, not a byte-identical archive claim.

This is a local unsigned Windows preview. New Mac/Linux binaries, publisher signing, physical devices and full application workflows remain separate gates. The independently qualified 0.30.1 all-platform draft and Gumroad kit remain preserved. No GitHub Actions were dispatched. This patch does not publish binary releases, Gumroad listings or private apps.

[Implementation and behavior](EXPORT_RELIABILITY.md) · [Scoped evidence](../qa/export-reliability-0.31.1.json).
