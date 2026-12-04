# Unsloppable.io 0.30.1 — consistent receiver integrity

Receiver bundle integrity now hashes raw archive files in Electron, matching Node's build-time manifest. Electron's normal filesystem can enter `app.asar` as a virtual directory; a Mac-style receiver bundle could otherwise be rejected even when unchanged. The correction preserves version/CPU/platform/size/SHA-256 checks.

A valid ASAR fixture reproduced different Node/Electron digests before the fix and identical digests afterward. Native desktop acceptance now checks this cross-runtime contract before creating any app. This fixture is not itself native Mac qualification; the platform's full build, create/download/open, cold-runtime and simultaneous-launch checks remain required.

The build script now emits exactly one no-publish policy, including when callers supply one already. This prevents duplicate CLI values from initializing the Linux publisher during a local build. Source/interface qualification builds the native runner before its lifetime test. Source-snapshot tests use a host-independent compiled adapter and retain the separate Mac Godot support guard.

The [0.30 dedicated receiver](COMPACT_EXPORTS.md), native small runner, app identity, recipient settings and all creator designs are retained. Previously qualified Windows 0.30 local files and their exact evidence remain unchanged. Publisher signing, physical-device acceptance, complete real-app workflows and manual accessibility remain separate release gates.

Mac packaging now follows the actual internal bundle filename, then delivers Unsloppable.io.app and a complete branded ZIP while preserving the Make App internal executable for compatibility. The Linux CI-only archive probe uses the hosted runner's required test launch flags. The website navigation uses a shorter download label so the full brand and action fit at 320 pixels without reducing text size.

Native diagnostics can select OS families. A targeted run cannot satisfy the five-platform release gate; the full matrix and source/interface checks still qualify the same commit before release.

Receiver tree identity ignores empty directories omitted by the actual packager copy, retaining file-content, executable-permission and symbolic-link checks. The copied Mac receiver is verified before its delivery ZIP is finalized. Local reproduction demonstrated the copy mismatch before this change and a match afterward.

Photographic theme restoration now uses CSS property APIs under the existing strict content policy. All 240 original-view checks and 54 utility-view checks pass without content-policy errors. Reduced-motion acceptance waits for the native media event to settle and still requires zero active animations; the source preference behavior is retained.

## Frozen native preview qualification

The [0.30.1 native acceptance](../qa/native-qualification-0.30.1.json) passed on Windows x64, macOS ARM64/x64 and Linux ARM64/x64 for commit `f93e48b8b3ebd3ca35740e83bc56ad906e28529b`. The same commit passed the full source/interface workflow. Native checks cover desktop creation, download/open, source removal, relocation, a fresh receiving profile with runtime downloads blocked, simultaneous generated apps and shutdown. The downloaded Windows EXE matched its release digest and all 418 source/artwork files. The five-platform GitHub release remains an unsigned, unnotarized draft; this does not certify physical machines or complete application workflows.

The [0.30.1 Windows seller draft](../qa/gumroad-kit-0.30.1.json) includes the verified EXE, three editable starters, tracked public source, first-use guidance, eight covers and a thumbnail. Image, page and complete ZIP-content checks passed. The free MIT tool and optional paid bundle remain distinct; no Gumroad listing or website was published.
