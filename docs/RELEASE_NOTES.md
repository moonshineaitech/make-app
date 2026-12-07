# Unsloppable.io 0.35.0 — useful recovery when an app fails

- Build failures, creator startup checks and the standalone runtime error window offer evidence-based repair steps and a ready-to-paste prompt for the original editable project in Codex, Claude Code, Cursor or another coding tool.
- Compiler and runtime signatures distinguish TypeScript, Rust, Godot, .NET/Unity, Python, Node, Go, Java, Swift and native linking/library failures, plus missing assets, toolchains, services, settings and database schemas. Suggestions are not claims that a root cause or fix has been proven.
- The first failing diagnostic and nearby source location survive verbose trailing output. Repair reports redact known credentials, private keys, signed URL values and author paths; review before sharing remains required. No project files or environment maps are attached, and no external model is called.
- `diagnose_project_failure` prepares a report without executing the project. `check_executable` and `make-app check APP` verify initial startup in a temporary receiving profile and return a repair handoff on failure. Older builders receive a bounded capability check before app execution.
- Local checks detect uncaught renderer exceptions, failed main-page loads, framework error overlays and empty app roots. Text-free canvas games remain valid startup controls. Ordinary console errors do not automatically mean the app crashed.
- Packaging success and local verification are reported separately. New native acceptance covers real malformed-manifest and missing-module failures, copied repair prompts in the creator and standalone failure window, cleanup, and preserved exports across all five OS/CPU targets.

[Recovery behavior, privacy and verification scope](FAILURE_RECOVERY.md)

---

# Unsloppable.io 0.34.0 — optional sharing ZIPs

- Enable **Export → Create a ZIP for sharing** to keep your standalone desktop app and save a ZIP next to it. The setting persists and is shared by all twenty Aero designs and Classic.
- Download and Recent apps remember the export's ZIP choice. Open app continues to launch the native executable. Recipients extract the ZIP before opening the app.
- Windows and Linux archives stream without buffering the app in memory; ZIP64 is used automatically for large archives. Existing compressed app payloads are stored without redundant recompression. Linux executable permissions are retained. Mac bundles continue to use native `ditto`, preserving their complete structure and links.
- Cancelled or failed ZIP creation preserves the finished native app and reports a retry action. Exclusive publication preserves existing filenames. Cached downloads distinguish ZIPs from native files and verify their hashes.
- CLI: `make-app make /path/to/project --zip`. MCP: `make_executable({path, zip: true})`. An older builder that cannot confirm ZIP creation produces a clear update error and preserves its app.
- Native desktop acceptance now selects ZIP through the actual creator, extracts a harness-created ZIP using the OS archiver, deletes the source/native original, then launches the extracted app. Windows x64, both Mac CPUs and both Linux CPUs use the same checks.

The recent 0.33 red native run was superseded by a successful five-target run after fixing canonical-path test fixtures and updating the vulnerable build dependency tree. Source/plugin verification and draft-release creation are separate workflows; the release workflow requires a successful native run from the exact same commit. Historical failed runs remain visible on GitHub.

[ZIP behavior and platform details](ZIP_EXPORTS.md)

---

# Unsloppable.io 0.32.1 — keep saves when projects move

- Export → Keep saves when updating accepts an earlier standalone app and shows which identity the next build will keep. No project configuration is needed. Ordinary same-project rebuilds continue to reuse their saved identity automatically.
- An explicit choice now takes precedence over a different local project binding. The earlier EXE and profile files remain available. Later default rebuilds use the adopted identity. Changed, stale, incompatible and cleared choices fail rather than silently producing a separate app.
- The complete CLI/MCP integration accepts `previousApp` (`--previous-app PATH` in the CLI). It checks the requested identity and requires confirmation from the matching builder. An older builder’s unconfirmed output is preserved and reported as an error.
- Identity writes use private staging, lock cleanup checks file ownership, and a failed lock write closes its handle so the next export can recover. The included Notes starter now displays the current brand while retaining its storage key.
- The 0.32.1 patch checks the original project kind as well as adapter and target. A generic static app cannot be mistaken for a Node project simply because both adapter tags are empty; native picker acceptance covers that rejection.

The actual packaged Windows creator matched all 421 source/artwork files. Native acceptance moved the real Notes starter, seeded a different local identity, chose the old EXE through the native picker, created a new version and retained both its actual note and a saved browser value. The older output remained byte-identical. Native note download, cancellation, invalid selection, cleared-token rejection and later default identity reuse passed. The original test attempt exposed an incomplete synthetic Windows profile and a fixture too small for the existing render check; the corrected test uses a complete profile and the real starter. The render threshold was preserved.

All twenty Aero designs plus Classic passed new-control, long-metadata, responsive and automated accessibility checks. Classic dark also passed separately. Local regression tests: 233 passed, one platform skip; 24 integration tests passed, with the new MCP property checked through the real protocol.

Fresh private TypeScript and Godot exports applied the selected previous identities despite initially different author-registry bindings. Source fingerprints matched. The TypeScript app read a value written by its older export in the same receiving profile. Godot source export and headless startup/shutdown passed. These checks do not validate full scientific/provider workflows or gameplay. The complete Windows coding-tool bundle also updated a moved Notes fixture and opened its relocated output after its source was made unavailable, with global Node absent and the default bundled builder in use.

This is a locally qualified unsigned Windows preview. The frozen 0.30.1 five-platform draft remains separate. New 0.32 Mac/Linux binaries, signing, physical devices, manual accessibility review and complete app workflows remain open. No GitHub Actions were dispatched; binary releases, the website, Gumroad and private apps remain unpublished by this patch.

[How to update an app](APP_UPDATES.md) · [Scoped evidence](../qa/app-updates-0.32.json).

---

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

---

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

---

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

---

# Unsloppable.io 0.30 — a dedicated app receiver

- Desktop-runtime exports automatically use a dedicated receiver with app opening, console/terminal controls, recipient settings and recovery. Creator views, artwork and examples stay out of that receiver.
- The full creator retains all twenty Aero designs plus Classic and the existing one-click create, rebuild, download and open flows. Compatible native apps retain the small native runner.
- Export results and descriptors report `runtimeVariant`; prior `runnerKind`, identity, save and launch formats stay compatible. Existing exported files need rebuilding to receive the change.
- Matching-host builds produce and validate the receiver before the creator. Repeat builds preserve unknown folders; production Windows signing is required for both packages.

The creator download now carries a receiver as well as its own runtime. Project data, dependencies and toolchains are not reduced by this change. [Details and build instructions](COMPACT_EXPORTS.md).

The [local Windows preview](../qa/local-validation-0.30.json) passed creation, rebuild, download, opening and saved-data retention, with 418 packaged source/template/assets matched. The source suite passed 207 tests with one POSIX skip, and all 20 integration tests passed. [Identical Notes payloads](../qa/compact-exports-0.30.json) measured 140.4 MB with the previous runtime and 114.6 MB with the receiver (18.4% smaller). [Two real projects](../qa/real-projects-0.30.json) passed scoped startup/storage checks; the TypeScript app also retained data when an existing profile moved from the old full runtime to the new receiver. Mac/Linux qualification, publisher signing, full real-app workflows/gameplay and public release publication remain separate gates. The prepared Gumroad product remains the independently versioned 0.29.2 draft.

---

# Unsloppable.io 0.28 — source notices and one-click rebuilds

- Desktop exports record a bounded, read-only source-file comparison. Detected edits during initial capture stop creation before compilation with an actionable retry message.
- Edits after capture leave the prepared app usable and show a source-update notice. Incomplete checks are labeled; they never claim that all source stayed unchanged.
- Export opens at the saved result, with **Rebuild latest** to re-inspect the project and create a fresh app. Automatic save names preserve the earlier file and stable app identity.
- Source notices persist in Recent apps without recording private filenames or file contents. Older receipts remain compatible.
- Rebuilt portable apps clear stale extracted-folder/workspace references when opening an existing profile, preserving app identity and recipient data while using the new bundle's launch record.

The checks use metadata, not transactional/content guarantees. [Scope and limits](SOURCE_REVIEW.md). The prepared 0.27 Gumroad kit remains a separate versioned draft; this source-review update is a new local Windows preview, not a public multi-platform release.

---

# Unsloppable.io 0.27 — native app lifetime and smaller compiled exports

- Fixed normal Windows native-export launches closing immediately: the process-supervisor control pipe now remains open until the actual application exits. Existing affected app files require rebuilding.
- Select the small runner after compilation, allowing eligible compiled GUI projects to omit the converter runtime. Retain the desktop runtime for console output, terminals, settings, environment, services, limits and hooks.
- Unsupported small-runner launch plans fall back to the desktop runtime; source development also finds the renamed Unsloppable executable template.
- Added a regression for normal launch and natural exit without startup-test flags, plus explicit runtime-selection coverage. Native test receipts recognize both old and new brand prefixes.

This remains an unsigned Windows preview. New macOS/Linux binaries, signed release and broad framework qualification remain separate gates. [Details](NATIVE_EXPORTS.md).

---

# Unsloppable.io 0.26 — identity and Creator Kit draft

- Make App is now Unsloppable.io, with a new glass U logo and Windows, macOS, Linux, web and coding-tool icon assets.
- The creator, library, all twenty Aero designs plus Classic, original collection views and local website preview use the new name. Existing theme artwork remains available.
- New package filenames use Unsloppable; the source repository, plugin IDs, internal executable name and data/export formats remain compatible. Existing saves and app identities retain their locations.
- Eight upload-ready Gumroad explainer images, a thumbnail, editable image source, listing, buyer welcome and seller fields are prepared as local drafts. The free MIT tool and optional paid convenience bundle are clearly distinguished.

Windows is a locally checked unsigned preview. Native Mac/Linux 0.26 binaries are not yet qualified. Public historical releases retain their original names. No Gumroad listing, website deployment or public binary release was published by this change.

---

# Make App 0.25 — local build-review candidate

- **Before creating:** project-file measurements, default-save and temporary free space, settings named in example files and Godot editor guidance appear in Export. Short/large scans explicitly report a lower bound, not a predicted export size.
- **Read-only inspection:** the desktop review, CLI and MCP expose the same preflight metadata without running project code or requesting network access. The preflight report returns setting names, not their example values.
- **Earlier failures:** known output-runtime shortfalls are rejected before preparation. Projects needing a source copy check the measured minimum temporary space before downloading tools or copying source. A missing Godot editor is rejected before copying a game project.
- **Consistent exclusions:** measurement shares the export's history/cache/secret-file and ignored-output filters. Linked folders are skipped during measurement and labeled incomplete; packaging retains its existing supported link handling.

The review was exercised on existing TypeScript/server and Godot projects with unchanged source-file fingerprints. Local Windows binary qualification is recorded separately. This is not a guarantee of final export size, sufficient build space, third-party service availability or correct example settings. External services/accounts remain app requirements. No new GitHub Actions cycle is required for routine development.

---

# Make App 0.24.1 — local window-fit update

- Opens as a centered, comfortable window within the display's usable desktop, leaving room around it and respecting taskbars/docks and display scaling.
- Measures the bottom toolbar so artwork and the sticky Create bar stay above it. The toolbar wraps only when needed.
- Short windows use the readable responsive layout with native minimize, maximize/restore and close controls. The existing photographic designs remain available at suitable sizes.

Actual native source/preload checks covered all twenty designs and Classic at four delivered viewport sizes (84 layouts). Geometry tests cover taskbar edges, small screens and offset displays. The [local Windows EXE passed packaged creator and window-control verification](../qa/local-validation-0.24.1.json); the 0.24 five-platform draft and published 0.23 files retain their original evidence. This patch has not been natively qualified on Mac/Linux.

---

# Make App 0.24 — verified draft: easier first use and recovery

Public downloads remain the independently qualified 0.23 preview. Version 0.24 passed its own source/interface and five-target native gates and remains a verified draft. It adds:

- **Examples:** choose Glass Notes, CSV Summary or Orbital Garden inside the app. An editable project is created in Documents, selected automatically and reused without overwriting edits.
- **Useful failure recovery:** specific explanations for missing Godot tools, dependency conflicts, network/access/disk problems, unsupported exports and oversized files, with relevant corrective actions.
- **Copy redacted report:** bounded diagnostics remove known environment secrets and local paths; users still review before sharing.
- **Small-file packing:** bounded buffered reads preserve the archive format and integrity/change checks. A scoped 4,000-module fixture was about 11% faster at the median on one Windows host; output bytes were identical.
- **Earlier compatibility guidance:** unsupported Mac Godot source is refused before export starts. Completed native builds keep their supported path.
- **Build dependency security:** patched archive, matching and process-spawn dependencies; guarded compatibility preparation preserves native header download checksums. The full dependency audit remains a release gate.

The approved twenty Aero designs and Classic remain intact. The new chooser passed 42 local layouts. After the security update, source/interface verification and native qualification passed on Windows x64, Apple Silicon Mac, Intel Mac, Linux x64 and Linux ARM64. The earlier local real-project results retain their exact Windows/binary scope. See the [implementation ledger](IMPROVEMENT_PROGRESS.md) and [validation record](VALIDATION.md). Signing/notarization, independent users/security review, broader device/project coverage and manual accessibility remain open. All 26 draft assets were verified; public downloads remain 0.23.

---

# Make App 0.23 — your app, ready to download

Generated apps are private local files. Nothing is automatically published.

- **Download app** saves the current completed app in Downloads. It is available on the success screen, in Export, and in Recent apps.
- Windows saves the generated EXE, Mac saves a ZIP containing the complete app bundle, and Linux saves the generated executable.
- Downloads retain a local checksum receipt, reuse an unchanged copy and preserve conflicting existing files. Cancellation removes the temporary copy and preserves the original export.
- Codex/CLI/MCP creation returns a `downloadFile` path. Skills link that user’s generated app, which they can upload manually to their own store.
- This publishes Make App itself; users’ generated apps remain local. Existing design collections and Open app workflow are preserved.

Native Windows x64, Apple Silicon Mac, Intel Mac, Linux x64 and Linux ARM64 qualification passed for the published 0.23 assets. [Direct downloads](https://github.com/moonshineaitech/make-app/releases/tag/v0.23.0) and [exact release evidence](../qa/release-validation-0.23.json) are available. Builds remain unsigned previews and are not Apple notarized.

## Documentation refresh — November 29, 2026

The README now leads with direct converter/plugin downloads, short create/download/share steps and an explicit compatibility table. New getting-started, technical specification, development and documentation-index guides cover runtime/data formats, limits, checksums, source structure and release evidence. The previous README is preserved as a labeled historical snapshot. GitHub issue forms now capture OS/CPU, the action used and redacted errors.

Current source CLI/MCP descriptions now correctly explain standalone source independence, build/setup execution during packaging and the private `downloadFile` result. This documentation/help update does not replace the published 0.23 binary assets or change their hashes; their exact source remains the commit recorded in the release evidence.

---

# Make App 0.22 — standalone files, stable saves

Choose a local project and create an app people can open directly. Recipients do not need Make App, the original project folder or a Make App account. Desktop output must match the recipient's operating system and processor.

## One-click downloads

| Computer | Download |
| --- | --- |
| Windows x64 | [Download EXE](https://github.com/moonshineaitech/make-app/releases/download/v0.22.0/Make-App-Windows-x64.exe) |
| Mac with Apple Silicon | [Download app ZIP](https://github.com/moonshineaitech/make-app/releases/download/v0.22.0/Make-App-macOS-arm64.zip) |
| Mac with Intel | [Download app ZIP](https://github.com/moonshineaitech/make-app/releases/download/v0.22.0/Make-App-macOS-x64.zip) |
| Linux x64 | [Download AppImage](https://github.com/moonshineaitech/make-app/releases/download/v0.22.0/Make-App-Linux-x64.AppImage) |
| Linux ARM64 | [Download AppImage](https://github.com/moonshineaitech/make-app/releases/download/v0.22.0/Make-App-Linux-arm64.AppImage) |

Windows: open the EXE. macOS: extract the ZIP and open Make App.app. Linux: allow the AppImage to execute using your file manager and open it. These are unsigned previews; publisher signing and Apple notarization remain open gates.

## What changed

- Rebuilding the same local project/target retains its app identity. Local web apps also keep their browser origin, allowing saved browser data to survive a rebuild.
- Eligible Windows native games use a small Rust runner instead of embedding the complete converter runtime.
- Godot 4 source projects export from a temporary copy when the editor and matching templates are available. Choose SDK paths once in Export options when automatic detection needs help. Godot macOS source packaging remains unqualified; desktop converter support and engine-specific source adapters are separate.
- Recent apps can open, back up and restore managed browser/profile data. Close the app first; restoration retains the previous profile. Native framework saves outside that profile need their own backup.
- Generated browser apps can save user-initiated file exports through a native Save dialog. Background and foreign-origin download requests remain blocked.
- Shared snapshots omit agent histories and regenerable editor caches. Windows uses shorter extraction paths for nested native tools, and macOS startup checks handle canonical system path aliases while refusing redirected profiles.
- All twenty Aero appearances share the same creator and utility controls.

## Coding tools

Download the complete **Codex Plugin** archive for your OS from Assets. It includes Node and the converter. Extract it into a stable folder, run **Install Codex Plugin**, and open a new chat. Other harnesses can use **Connect Coding Tool** or the included CLI/MCP bridge. This independent integration is not an approved OpenAI Directory listing.

## Evidence and scope

BUILD-VERIFICATION.json identifies the exact passing source and five native platform jobs. Platform manifests and SHA256SUMS files identify the downloaded assets. The workflow creates and opens generated desktop apps, tests source removal/relocation, checks shutdown and exercises fresh runtime setup on the corresponding host.

Local Windows checks additionally exercised an actual TypeScript application across two rebuilt exports, a real Godot source export, note editing/text export and browser-data backup/restore. Tests intentionally close their temporary copies; normal generated apps remain open until the user closes them or their own program ends. A startup check is not a complete gameplay or authenticated-cloud test.

Generated Windows apps use an EXE, Mac apps use a complete .app bundle, and Linux apps use a .run file. Those finished outputs carry their project snapshot and supported runtime or compiled artifact. External accounts, APIs, databases, hardware and OS libraries remain project requirements.

Native Android APK and iOS IPA export are not included. Static web exports support compatible browsers and HTTPS hosting; they do not turn arbitrary desktop/backend programs into mobile-native apps. Physical-mobile, clean-machine, manual screen-reader/high-DPI and publisher-trust acceptance remain open.

The MIT-licensed [source and original starter projects](https://github.com/moonshineaitech/make-app) are free. No website deployment or account is needed to use the local converter.


## Previous: Make App 0.21.0 — reconnect moved apps

Recent apps can reconnect a moved or renamed standalone export with **Find moved app**. Its native picker accepts a finished app, compares its bounded embedded settings with the saved export identity, updates that entry and refreshes the current app’s Open action. Cancelled selection and a different export preserve the saved location. Local fallback history follows the new path without adding a duplicate row. Missing current exports no longer leave Open enabled.

Available older receipts automatically acquire an identity. Entries already missing without one explain that a new export is needed. A previous startup result remains historical; moving the app or changing its file metadata recommends another check. This settings match and metadata hint are not a full-file integrity attestation or publisher signature. The standalone launch path continues to verify its runtime and payload.

The original ten and studio ten designs share the recovery control and responsive layout. Windows, macOS and Linux keep their matching formats and host requirements; the current local binary qualification is Windows x64.

## Previous: Make App 0.20.0 — check an export before sharing

Check launch runs a newly exported desktop app in a temporary receiving profile, checks initial startup, stops it and removes that copy. Export and Recent apps share the action across all twenty designs. Results distinguish passed, failed, cancelled, timed out and older unsupported exports; Recent apps records the last result locally. This is a startup check, not a full functionality or gameplay test.

New exports carry a versioned check protocol. A per-run token correlates completion with the launched app; damaged settings and older outputs are refused before execution. Cancellation and deadlines use the process supervisor, and temporary copies are cleaned up. Closing the creator waits for an active operation’s cleanup. Check logs use the existing secret redaction before they reach the creator.

Directly selected Python files now use the same managed interpreter adapter as Python projects. GUI/game imports preserve native mode, so these files no longer fall through to a source-dependent script launcher.

## Previous: Make App 0.19.1 — direct game files and recoverable creation

Projects and creation guidance can open a native file picker for HTML games, exported executables and supported scripts. Cancelling preserves the current project and result. A folder with no detected entry offers direct file selection; real multi-target projects retain their entry chooser.

Failed creation and failed opening have readable recovery dialogs with the exact reason, local troubleshooting details and retry or fresh-copy actions. Build logs stay available in an expandable section. User cancellation remains separate from failure. The shared controls and guidance work in all twenty designs.

Native acceptance now verifies file selection, cancelled selection and invalid-picker rejection. Native game shutdown no longer interrupts its test report; report readers wait for complete JSON. Routine pushes remain free of automatic Actions runs.

## Previous: Make App 0.19.0 — one workspace, every design

Every original and studio design exposes the same project, export and workspace controls. Export options show Windows, macOS and Linux, the five supported OS/CPU combinations, and matching file formats and sharing instructions. Desktop creation remains local to the matching OS and CPU; unsupported cross-host requests are refused before a save prompt.

Project dropdowns use an opaque text/background palette across all twenty themes. The project library highlights the current project, refreshes saved Codex projects and remembers recently browsed folders. Multi-project folders expose a project chooser. Inspection reports known unsupported standalone runtimes before creation.

Recent apps use local completion receipts to open or reveal registered exports after restarting Make App. Moved files are reported as unavailable, and clearing the list preserves the files. Native clipboard writing is scoped to the trusted converter UI; project windows keep their separate permission rules. Export options include copy-path, create-another and sharing guidance.

Standalone exports retain their verified project/runtime bundle, extraction progress, cancellation cleanup and cached launch behavior. This remains an unsigned preview; release binaries remain draft and the website remains local.

Create remains actionable when detection, entry selection, output format or target requirements need attention. A readable dialog explains the reason and offers the next action; it can copy local troubleshooting details. Named HTML game files and Windows exported game folders are discovered automatically, with choices when several entries remain. Godot/Unity editor projects explain the current engine-export requirement. Routine pushes no longer start GitHub Actions; source checks run on pull requests or manual dispatch, and native qualification is reserved for deliberate release work.

## Previous: Make App 0.18.3 — visible standalone startup

First launch now reports actual verification and extraction progress, including completed files and bytes. The opening window retains its log for late subscribers and errors, and cached launches show a separate starting state. Cancel remains visible in the compact opening layout.

Extraction caches prepared directories and processes small files with a bounded queue of eight writers. Large assets stay streamed. Writes finish and close before links are created or failed/cancelled extraction folders are removed. Regression coverage includes simultaneous disk failures, cancellation with active writes, binary assets, permissions and internal dependency links.

Standalone output formats and runtime coverage are unchanged. Previously generated apps need to be regenerated to use the improved opening flow. This remains an unsigned preview; release binaries remain draft.

## Previous: Make App 0.18.2 — relocated pnpm workspaces

Packaged dependency snapshots now skip pnpm checks that depend on the developer computer’s old workspace path. The bundled archive is checked before extraction, and the recipient runs its included dependencies without an implicit install. Live source projects keep the strict dependency check. The fix was verified against the moved Vespera snapshot.

Installed dependency code directories named credentials are preserved; secret-file exclusions now distinguish those code directories from actual credential files. This was verified against the CoWork SDK import path.

## Previous: Make App 0.18.1 — practical standalone packages

Standalone packaging now excludes known generated output folders (release, public-release, work and outputs) when the project explicitly ignores them. Runtime commands and workspace paths take precedence, and production build assets such as dist remain included. This avoids embedding old installers and development tool archives in a new app. A Windows single-file size guard refuses oversized output before replacing any existing file.

## Previous: Make App 0.18.0 — standalone desktop apps

Generated desktop apps now contain a streamed, compressed project snapshot, installed dependencies and a managed runtime or a compiled artifact. Move or share the Windows EXE or Linux run file; macOS apps include the payload inside their application bundle. The recipient does not need the original project directory or Make App installed. A private writable copy is extracted on first use, with application data stored on the receiving computer.

Node apps include the verified Node distribution and their package manager when needed. Supported compiled adapters build in temporary source snapshots and ship their artifacts rather than requiring the recipient to install the compiler. Python and Java retain bundled interpreter runtimes. Packaging refuses unsupported self-contained runtime combinations instead of creating a launcher tied to the developer computer.

Packaging can run dependency and build scripts. The original project stays untouched. Dot-env files, private key files, version-control folders and common caches are excluded; external services, credentials and OS libraries remain application requirements. Native acceptance verifies relocated output after deleting its temporary source, with a new profile and runtime downloads blocked. Builds remain unsigned previews and GitHub assets remain draft.

## Previous: Make App 0.17.0 — a shorter local desktop flow

Choose a project, create its app, then use Open app from the same primary button. Desktop creation now saves a fresh file on your Desktop by default, without a save-location prompt or overwriting existing apps. An optional Ask where to save choice remains available. The last successfully inspected native project is restored on the next start, without running it automatically.

Creation still does not execute project code. Open app is a separate user action and starts only the desktop output created by this converter session. Closing the converter leaves the opened app independent. Every native target checks the real desktop create/open/shutdown path, zero save prompts, ordinary launch and an empty-cache runtime download. Browser demonstrations remain clearly labeled and do not open local executables.

The existing designs and optional integrations are retained. No account, hosted workspace or website is needed to use the desktop converter. Preview builds remain unsigned; macOS publisher notarization is separate.

## Previous: Make App 0.16.0 — eight Aero refinements

Eight cumulative passes refine the approved photographic direction: composition and materials; desktop navigation; project workspace; current-atmosphere exhibits; tactile controls and truthful creation feedback; complete website and download flow; quieter glass motion with an explicit preview; and small-screen, keyboard and assistive-display refinements. All twenty themes, twelve utility views, original creator compositions and bundled artwork remain.

New interaction checks cover project-search shortcuts, pin focus, theme focus, motion preview, gallery empty-state recovery, live workspace links and platform-specific installation hints. Source, native and fresh-cache qualification records are specific to this release. The site remains local and binaries remain unsigned previews.

## Previous: Make App 0.15.0 — complete Aero design and first-launch verification

The complete website now shares the application's photographic Aero materials, readable typography and glass controls. Its live gallery includes all twenty designs, Original/Studio collection filters and search. Selecting a design updates the actual embedded interface; it remains a clearly labeled browser demonstration with sample projects.

All twenty app designs and twelve utility views retain the refined workspace, direct saved-project access, keyboard-accessible compact navigation, and in-place Appearance library. Original photographic creator compositions and artwork are preserved. Both collections retain adjustable glass motion and operating-system reduced-motion support.

Windows runtime setup uses the built-in native ZIP extractor when available, with the PowerShell fallback retained for compatible older environments. A new native acceptance phase starts with an empty runtime cache, bypasses an installed Node executable, downloads and verifies the official runtime, launches the original project with no setup clicks, and checks shutdown. Cold-runtime verification is required for every desktop target and embedded in each platform manifest. The cold test has a bounded setup-specific deadline; the ordinary launch smoke retains its shorter deadline.

Draft creation now also requires successful source/interface verification for the exact native-build commit. Download files, complete coding-tool bundles, checksums, dependency inventories and platform manifests are built together. The release remains an unsigned, non-notarized preview; signing, physical-device and manual accessibility acceptance are separate gates. The website remains local unless its owner chooses to publish it.

Fresh-cache acceptance exposed and corrected the Linux Node release selector: the official index uses `linux-x64` and `linux-arm64`, while macOS uses the `-tar` suffix. Existing installed runtimes had hidden the Linux download failure. Failed setup now reaches the smoke report immediately, and native diagnostic artifacts are retained on failed jobs.

## Previous: Make App 0.14.0 — a clearer Aero workspace

The overview now shows saved projects directly, alongside the current project's original glass illustration, output and detection status. Horizontal layouts use four primary destinations and a keyboard-accessible More menu. Existing sidebar compositions and all twelve utility views remain available.

The Appearance library includes larger previews, live search, Original/Studio collection filters and a current-design marker. Applying a theme keeps the library and search open and preserves the selected project. The glass surfaces, typography, scrollbars, project rows and narrow layouts are refined across all twenty designs. The measured photographic creator screens and existing artwork are retained.

Release verification is recorded per build. Local Windows packaging and renderer checks do not imply that a new native Mac/Linux matrix has run. Previous verified 0.13 downloads remain separate from this design iteration. Preview signing and clean-machine requirements still apply.

## Previous: Make App 0.13.0 — complete Aero workspaces and glass motion

Both interface collections are included: the original ten photographic designs, each with its creator and twelve matching screens, plus ten additional Studio designs. Switch collections and themes without losing your selected project or creation progress. All artwork is bundled locally.

Seven coordinated motion treatments cover glass highlights, entrances, press feedback, ripples and focus, image depth, panel lighting, and selection/build/success feedback. Choose Glass, Subtle or Reduced motion in Preferences. System reduced motion takes precedence, and decorative motion pauses while the app is hidden.

The twelve utility views include project search and pins, project details, output formats, first launch, build activity, recent apps, coding tools, appearance, preferences, help and about. The website shares the actual renderer with clearly labeled sample data.

Download the converter for your own operating system, or the complete coding-tool bundle if you want Codex/MCP integration. Windows uses a portable EXE; macOS uses a ZIP containing an app; Linux uses an AppImage. Apple Silicon, Intel Mac, Linux x64 and Linux ARM64 have separate builds. No global Node installation, account or API key is needed to open the converter. Project-specific runtimes may still be required.

Local 0.13 verification recorded 294 layout checks, 32 automated accessibility scans, all twenty motion themes and a native Windows creation smoke. Release assets are admitted separately by the exact-commit native five-target workflow and source verification; see BUILD-VERIFICATION.json for the release's actual evidence.

This is an unsigned, non-notarized preview. Generated desktop launchers require the original project folder and a compatible computer. Web exports serve existing static builds; they do not make backend or native code run on phones. This independent integration is not an approved OpenAI Directory listing. See [distribution guidance](https://github.com/moonshineaitech/make-app/blob/main/docs/DISTRIBUTION.md).

## Previous: Make App 0.11.0 — photographic Aero interfaces

The ten selected Aero concepts now use their original scenic artwork, glass frames, pictograms and button materials, with measured 1487 × 1058 layouts. Project paths, saved projects, app names, output choices and creation actions remain real editable controls. Each design retains its own composition, including Botanical’s sidebar, Citrus’s three columns and Pearl’s creation summary.

Click the Make App wordmark or press Alt+T to change themes. The native creator uses the illustrated titlebar with working minimize, maximize/restore and close controls. Click the detected project to review requirements and entry points. Narrow windows, zoom and forced colors retain the responsive form. The website uses the same renderer and clearly labeled samples.

## Previous: Make App 0.10.0 — ten atmospheres, one click

Open **Themes** to choose Midnight Tide, Botanical Canopy, Stratosphere, Pearl Current, Citrus Circuit, Cobalt Hydro, Aurora Lake, Sunset Estuary, Glacial Quartz or Meadow OS. Each appearance includes locally bundled scenery, optical glass materials and a coordinated palette. Classic keeps system, light and dark modes. Existing preferences are preserved; new profiles start in Midnight Tide.

- The thumbnail chooser supports keyboard navigation, Escape dismissal and focus restoration. Choices persist locally and synchronize between windows in the same profile. Theme changes preserve the project, output format, name and active creation.
- The ten backgrounds, thumbnails and three glass ornaments add approximately 2.9 MB, require no network access and contain no project content. Unsupported storage falls back to a session-only choice.
- Larger labels, inputs and supporting copy, stronger contrast, 200% zoom support and narrow-window layouts keep the new materials readable. Theme color schemes override an opposing OS palette explicitly.
- The complete website retains a full-size interactive creator preview and the same theme chooser. The preview labels its sample projects and cannot read files or create executables.
- Automated Aero verification covers every theme at four widths, chooser states, persistence, invalid preferences and creation. The existing native creator, website and five-target desktop acceptance remain separate checks.

## Existing desktop and integration capabilities

The creator and complete product website now share a new interface: warm translucent materials, locally bundled Geist typography, precise iconography and a quieter hierarchy. Project selection, output format and saving stay in one view. System, light and dark appearance modes carry through to the launch and terminal screens.

- Responsive layouts, readable supporting text, visible keyboard focus, reduced-motion support and forced-color fallbacks.
- A complete static website with an interactive sample-project preview, coding-tool tabs, device guidance, FAQs and a platform-specific download chooser. The preview uses the actual app renderer without reading files, creating apps or running project code.
- The download chooser uses published GitHub assets and explains when builds remain in draft review. No remote fonts, analytics, account or application backend.
- Stale project-inspection responses cannot enable creation for a newly typed folder. Switching projects clears outdated results and requirements.
- Windows portable runtimes and Linux extract-and-run AppImages now use separate extraction directories for every launch, preventing overlapping apps from replacing or removing each other's runtime files. Linux temporary directories are private and cleaned on exit. Native acceptance starts a second app after the first project is running, then checks both results and shutdown.
- A bounded native Electron design check covers 15 responsive/theme combinations, automated accessibility rules, preview sizing and creation, cancellation, invalid-folder and website-control states. Native acceptance separately creates and launches generated apps on all five desktop targets.

See docs/INTERFACE.md for website preview, hosting and verification instructions.

## Coding-tool integrations

Ask your coding tool to make an app for the current project. The Codex plugin now chooses a fresh output name automatically and includes the updated run-project skill. The same engine is available through MCP and a JSON command-line interface.

- Complete platform bundles include a Connect Coding Tool setup and a Make App command. No Codex installation, global Node or API key is required for other harnesses.
- Project-scoped adapters cover Codex, Claude Code, Cursor, current VS Code/Copilot, legacy VS Code Local, Gemini CLI, OpenCode and generic MCP import. Current Copilot and Claude can share the portable .mcp.json connection. The OpenCode adapter targets its current mcp.servers schema.
- Setup preserves comments and other server settings, supports preview/status/removal, refuses conflicting or malformed settings, and rejects linked configuration paths. Disconnect preserves unrelated changes made after installation.
- The CLI and MCP tools use one shared implementation for inspection, native creation, static web export and converter handoff. Only the local project path is required for creation. Default outputs are new siblings under Make App Outputs.
- A reusable make-app MCP prompt guides clients that support prompts. The Codex plugin also includes the run-project skill.
- Runtime dependency inventories now include the integration bundle's dependencies as well as the converter's.
- Source hashing retries a file from fresh metadata when OneDrive/cloud hydration changes its first-read timestamps. A hash is accepted only after a stable before/after read; persistently changing files still fail after three attempts.

Download the complete Codex Plugin archive for your desktop OS/architecture. Extract it to a stable folder. For Codex, run Install Codex Plugin and open a new chat. For other tools or project-only Codex setup, open Connect Coding Tool and choose your project. Source and detailed compatibility instructions are in docs/HARNESSES.md.

Adapters are tested by generating configurations, launching the actual MCP server through their emitted commands, invoking inspection and removing connections while preserving unrelated settings. This does not certify every vendor UI or proprietary harness. A local shell-capable harness can use the CLI; hosted-only sessions need a local bridge or accessible worker. No remote execution listener is exposed.

This remains an unsigned, non-notarized preview. Desktop apps require their original project folders and compatible hosts. Static web exports need HTTPS hosting and do not run backend/native code on phones. Signing, clean-machine, physical-device and manual accessibility acceptance remain separate gates. The independent plugin is not an approved OpenAI Directory listing. Build verification records identify the exact source commit and five native jobs used for the draft.
