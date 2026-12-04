# Unsloppable.io 0.30 compact receiver qualification

The [local Windows EXE](../qa/local-validation-0.30.json) passed creator creation/rebuild/download/open checks, stable identity, saved data and window controls; 418 packaged runtime/template/assets matched source. The source suite passed 207 tests with one POSIX skip, and all 20 integration tests passed. The earlier sandbox attempt could not create junctions or complete a native process probe; the authoritative rerun used native Windows access.

The [controlled size comparison](../qa/compact-exports-0.30.json) used identical project data and identity: 140.4 MB full-runtime Notes export versus 114.6 MB receiver export, an 18.4% reduction. The creator is larger once because it contains both runtimes. The packed receiver excludes creator art/views/examples, retains controls/fonts and passed [four light/dark settings layouts](../qa/receiver-settings-0.30.json) plus native encryption, recovery and IPC-scope checks. The full creator UI inherits the unchanged 0.29.2 branding/theme layout evidence.

The [source-unavailable credential fixture](../qa/recipient-export-0.30.json) passed three recipient launches, real menu restarts, saved-data retention, encrypted reuse and session expiration with runtime downloads blocked. Its [intentional failed launch](../qa/recipient-failure-0.30.json) confirmed redaction of synthetic values in visible and persisted diagnostics.

[Real-project checks](../qa/real-projects-0.30.json) cover a TypeScript/server app page, local storage, settings, bounded continued opening and a warm full-runtime-to-receiver profile update; a real Godot source export passed headless startup with the small runner. Both source fingerprints stayed unchanged during creation. Provider authentication, complete application workflows, gameplay, clean physical devices, manual accessibility, signing and new Mac/Linux qualification remain open. No public binary release, website or Gumroad listing was published; no GitHub Actions were dispatched for this change.

# Unsloppable.io 0.29.1 local Windows hardening

The [0.29.1 Windows qualification](../qa/local-validation-0.29.1.json) matched all 413 packaged runtime/template/assets and passed creation, rebuild, download, opening and saved-data retention. Its [standalone receiver](../qa/recipient-export-0.29.1.json) passed three launches with original source unavailable: required setup, real menu restarts, encrypted reuse and session expiration. An [intentional failed launch](../qa/recipient-failure-0.29.1.json) confirmed redaction in the returned error, saved library error and run receipt. The source suite passed 200 tests with one POSIX skip; all 20 integration tests passed.

The unchanged settings UI inherits the 42-layout 0.29 evidence below. [Two real projects were also rebuilt with this exact 0.29.1 converter](../qa/real-projects-0.29.1.json): the TypeScript/server app passed page, local-storage and settings-menu checks; the Godot export passed headless startup. Both prior test-export identities were retained and both source fingerprints stayed unchanged. These checks do not establish provider authentication, complete app workflows or full gameplay. This is an unsigned local Windows preview. Signing, clean physical computers, manual accessibility and new native Mac/Linux acceptance remain open. No release or Gumroad listing was published.

# Unsloppable.io 0.29 local Windows evidence

The [qualified Windows candidate](../qa/local-validation-0.29.json) passed native creation, rebuild, private download, opening and saved-data retention, with all 413 packaged source/template/assets matched. The [standalone recipient fixture](../qa/recipient-export-0.29.json) ran with its original source unavailable and checked initial required settings, real menu restarts, encrypted reuse, session expiration and retained app data. [Forty-two settings layouts](../qa/recipient-settings-layouts-0.29.json) passed across twenty Aero designs and Classic with visible actions and no automated WCAG-tagged violations.

[Two real projects](../qa/real-projects-0.29.json) passed scoped checks: a TypeScript/server app opened its page and settings menu and retained local storage; Godot source produced a small-runner export that passed headless startup. Both source fingerprints stayed unchanged. This does not certify provider credentials, full app workflows, gameplay, native Mac/Linux, clean physical devices or signing. The 0.29.1 privacy hardening patch is qualified separately; the prepared Gumroad kit remains 0.28.1.

# Validation and open gates

## 0.25 local build-review candidate

The Windows x64 candidate passed packaged creator, compact Export review, create/download/open, Recent apps, startup-check and window-control acceptance. Its 398 packaged runtime/template/asset files matched source commit `e853c0cc9da9e9fb10dad58b8adbc3aa961c05f5`. Local regressions passed 163 tests with one platform-specific skip; all 20 integration tests passed, including real MCP inspection returning preflight metadata without executing the project.

The read-only review was exercised on an existing TypeScript/server project and a Godot source project; checked source-file fingerprints were unchanged. The TypeScript scan reached its bounded budget and truthfully reported a lower bound. The Godot source was additionally exported by the packaged converter and passed isolated headless startup/shutdown using the native runner, with the original full source fingerprint unchanged. This does not establish gameplay or authenticated service behavior. The generated game remains a private owner download, separate from the converter delivery.

Tests verify secret/example values are omitted from the preflight report, links are skipped during measurement, oversized ignore reads are bounded, and known destination/temp shortfalls stop before expensive preparation or output writes. The figures do not predict export size or guarantee sufficient space for later downloads/build output. Unknown filesystem capacity remains unknown. [Exact binary hash and scoped evidence](../qa/local-validation-0.25.json) are recorded separately from previous releases. No Actions were dispatched; Mac/Linux native qualification and signing/notarization remain open.

## 0.24.1 local window-fit patch

The local Windows x64 EXE passed native creator creation, opening from the creator and Recent apps, startup checks, and minimize/maximize/restore acceptance. Its 396 packaged runtime/template/asset files matched source commit `59a0327ebb4bfbc8d587d7bbbac018cb4cdbd0e9`. The final native source/preload layout check covered all twenty designs plus Classic at actual 1240×900, 1000×720, 940×560 and 540×440 viewports (84 layouts), with no horizontal overflow or toolbar overlap. Short windows used the readable responsive layout and retained window controls. Geometry tests cover usable desktop bounds, small screens and offset displays. The local regression suite passed 155 tests with one platform-specific skip.

[Exact binary hash and scoped evidence](../qa/local-validation-0.24.1.json) are recorded separately from the 0.24 draft. No GitHub Actions were dispatched for this patch. Mac/Linux native qualification, signing and notarization remain open; the existing public downloads were not replaced.

## 0.24 native release qualification

The combined converter/plugin security update passed [all five native targets](https://github.com/moonshineaitech/make-app/actions/runs/47265635998) and [source/interface verification](https://github.com/moonshineaitech/make-app/actions/runs/47265638291) at `488d4389ac772e0f39efb08feba86ff5bc236eae`. Windows x64, Apple Silicon Mac, Intel Mac, Linux x64 and Linux ARM64 each built the converter and passed the create/download/open, fresh receiving-profile, bundled-runtime, source-removal/relocation, CLI and simultaneous-app checks. Both full dependency audits passed. The source run includes the shared design, Aero, views, originals, motion and usability checks.

The [verified release workflow](https://github.com/moonshineaitech/make-app/actions/runs/47266873771) passed and created a draft with all 26 expected assets. [Exact source, release state and asset hashes](../qa/release-validation-0.24.json) are recorded separately from the local candidate. Public downloads remain 0.23 until publication. Builds remain unsigned and Mac builds are not notarized. These fixture checks do not establish universal language/framework compatibility, complete private-app workflows, gameplay or independent clean-device acceptance. The local real-project qualification below remains tied to its own exact Windows binary.

## 0.24 local Windows candidate

The local Windows candidate includes editable starter selection, classified creation failures and redacted support reports. It passed actual native create, private download/reuse, opening, recent apps, startup/cancellation and the corrective Godot-settings flow. Existing starter edits were preserved. Source tests passed 150 regressions with one platform-specific skip; all 20 integration tests passed. Twenty shared-theme checks and 42 example-chooser layouts across the twenty Aero designs plus Classic passed without automated accessibility violations.

An app built from the native-created Notes starter edited/exported text while its source folder was temporarily unavailable; that owned test source was restored. An existing TypeScript/server project opened its actual page, used local storage and stayed usable for a fifteen-second observation with bundled Node and runtime downloads blocked. Its app identity was retained and original source fingerprint was unchanged. An existing Godot source project exported through the final converter, used the native runner and passed headless startup/shutdown with unchanged source. These are not complete application, cloud-service or gameplay checks.

A scoped 4,000-small-module packing benchmark had median 2,885 ms before and 2,558 ms after, with byte-identical archives across six runs. It describes one Windows fixture under the recorded conditions, not whole-project or launch performance. Small-file growth and cancellation preserve bounded reads, handle closure and partial-output cleanup.

[Sanitized local evidence](../qa/local-validation-0.24.json) identifies the exact candidate hash and runtime source commit. Packaged runtime source/templates and binary assets were compared with the checkout; text line endings were normalized. Public downloads remain the separately qualified 0.23 preview. The local qualification itself dispatched no Actions and published no binary, website or private app. Any later native release qualification is recorded separately.


## 0.23 native desktop release

The published 0.23 prerelease passed native build and the complete create, private download, repeat-download reuse, persisted receipt, open, fresh receiving-profile, source-removal/relocation, CLI download-file and simultaneous-app launch acceptance on Windows x64, Apple Silicon Mac, Intel Mac, Linux x64 and Linux ARM64. Source/interface verification passed for the same commit. Mac app ZIPs were tested as complete archives on both Mac architectures.

[Release evidence](../qa/release-validation-0.23.json) records the exact qualified source and public asset checksums. Generated user apps remain local and private. Publisher signing, Apple notarization, broader clean-device coverage and manual accessibility acceptance remain open. Native Android APK and iOS IPA exports are not included.

## 0.23 local Windows qualification

The packaged Windows converter passed the complete create, private Download app, repeat-download reuse, persisted receipt, recent-app open, cold receiving-profile, source removal/relocation, CLI creation and simultaneous-app launch flow. All 139 applicable regression tests and 20 integration tests passed; one POSIX-only test was skipped. All twenty design usability checks passed. A real private project export was copied byte for byte into its owner’s Downloads folder and reuse was verified. No private app was published. [Sanitized local evidence](../qa/local-validation-0.23.json) records the limits; native release qualification follows separately.

## 0.22 native desktop release

The published 0.22 prerelease passed native build, generated-app creation/open/shutdown, fresh receiving-profile, source-removal/relocation and harness-CLI acceptance on Windows x64, Apple Silicon Mac, Intel Mac, Linux x64 and Linux ARM64. Source/interface verification passed for the same commit. The canonical macOS startup-check path and isolated Windows extraction-cache regressions were corrected during this qualification.

[Release verification](../qa/release-validation-0.22.json) records the exact source revision, workflow runs and all public file digests. Publisher signing, Apple notarization, clean-machine coverage, physical mobile and manual screen-reader/high-DPI acceptance remain open. This is a desktop preview; native Android APK and iOS IPA exports are not included.


## 0.22 local Windows qualification

The local Windows x64 converter passed 134 regression tests with one POSIX-only skip, all 20 coding-tool integration tests, two native-runner tests, all twenty design usability checks and 54 utility checks. The source commit and EXE hash are recorded in [the sanitized evidence](../qa/local-validation-0.22.json).

An actual TypeScript server project was exported twice with the packaged converter, opened with isolated receiving profiles, system Node unavailable and runtime downloads blocked. Both exports kept the same app identity and browser origin, and a saved browser preference survived the second export. Its source fingerprint stayed unchanged. A Windows long-path regression now launches a bundled native tool from the shorter runtime cache.

An actual Godot source project was exported through the packaged converter without changing its source fingerprint. Its small native runner passed headless startup and shutdown in a temporary receiving profile. The public Godot starter also completed its save/read self-test with engine notices included. These are not complete gameplay checks.

The public Glass Notes starter passed editing, user-initiated text export through a native Save dialog, saved-note continuity across two exports, browser-profile backup/restore and preservation of the previous profile. No private project files or raw private logs are included in the public evidence or starter kit.

This is local Windows evidence, not native Mac/Linux qualification or a signed stable release. A separate release build records the exact platform assets it actually qualifies.


## 0.21 local Windows qualification

The final local Windows x64 converter passed 122 regression tests, with one POSIX-only test skipped, and all 20 plugin/integration tests. Every approved design passed missing-export recovery controls, disabled unavailable Open actions, historical-check guidance, readable native menus, narrow layouts and automated accessibility checks. The utility views passed 54 checks. The local built browser demo continued to label simulated startup checks explicitly.

An existing native game was packaged through the creator, moved and renamed while the converter stayed open, and detected as unavailable by opening Recent apps. Find moved app preserved the saved location after cancellation, rejected a different existing export, and reconnected the correct file without duplicating its history row. The current app's Open action followed that new location. The moved game passed Check launch, cancellation cleanup, opening from the creator and opening from Recent apps, with complete native shutdown reports and unchanged original game files. This verifies startup and shutdown, not complete gameplay.

Canvas-only HTML, dependency-bearing Node and directly selected Python fixtures passed the final binary's startup check after their sources were deleted and exports moved. An intentional exit-code-7 fixture correctly failed. System runtimes were unavailable, runtime downloads were blocked, exported-file hashes stayed unchanged and temporary receiving copies were removed. Regression fixtures also covered saved-identity migration, file-metadata changes, rejection of redirected macOS bundle settings, and clearing history without restoring entries. The macOS bundle test exercises the file layout on Windows; it is not native macOS acceptance.

The sanitized [qualification record](../qa/local-validation-0.21.json) identifies the runtime source commit and executable hash. The previous 0.20 and earlier evidence remains preserved separately. No Actions run, website publication or new binary release was started. Current native qualification is Windows x64 and the preview remains unsigned.

## 0.20 local Windows qualification

The final local Windows x64 converter passed 118 regression tests, with one POSIX-only test skipped, and all 20 plugin/integration tests. All twenty designs passed the shared launch-check dialog, narrow layouts and automated accessibility checks. The utility views passed 54 checks. The built browser demo includes the shared export and readiness files and explicitly labels its simulated check as preview-only.

An existing native game build was selected and packaged through the actual desktop creator. Check launch passed from Recent apps, a second check was cancelled from Export options with its temporary receiving profile removed, and the app opened from both the creator and Recent apps with complete shutdown reports. Original game fingerprints remained unchanged. This checks native process startup and shutdown, not full gameplay.

Canvas-only HTML, a Node command with an installed dependency and asset, and a directly selected Python file passed the production startup check after their temporary sources were deleted and the exports were moved and renamed. System runtimes were unavailable and runtime downloads were blocked. An intentional exit-code-7 program correctly returned a failed check. Every receiving copy was removed and exported-file hashes remained unchanged. Older exports were refused before execution. A Windows known-folder lookup failure discovered during qualification was fixed before the final build and rerun.

The sanitized [local qualification record](../qa/local-validation-0.20.json) identifies the final runtime source commit and executable hash. Temporary test copies were removed after preserving one useful native-game example and verification records. No Actions run, website publication or new binary release was started. This version was qualified locally on Windows x64; earlier real-project and macOS/Linux evidence keeps its original version scope. The preview remains unsigned.

## 0.19.1 local Windows qualification

The source suite passed 111 tests, with one POSIX-only check skipped on Windows. All twenty designs passed direct file selection, recovery from an unknown entry, readable failed-creation guidance, native-menu contrast, five target choices and responsive dialog checks. A controlled IPC failure exercised the actual creator’s error dialog and successful retry; Classic and website layout checks also passed.

The final local Windows converter selected the existing Congressional game EXE through its native file-picker API, cancelled a subsequent selection without changing the source, rejected an invalid picker kind, created the standalone game through the desktop creator, and opened it from both the creator and Recent apps. Both native processes stayed alive through the bounded startup check and stopped with complete JSON reports. Original game fingerprints stayed unchanged. A separate moved CLI export included the PCK game data and ran without system Node. This is startup/shutdown verification, not a new gameplay playtest.

A named HTML game and an installed-dependency fixture ran after deletion of their temporary sources. Final converter and retained game-bundle integrity were verified after removing the three temporary test profiles. The current iteration used local Windows checks; no GitHub Actions run or website deployment was requested. Earlier actual-project and cross-platform evidence below retains its original version scope.

## 0.19 local Windows qualification

The local Windows x64 build includes actionable Create guidance, named HTML and exported-game detection, the shared toolbar, five OS/CPU choices and saved export receipts. All twenty designs passed menu contrast, target selection, Create guidance, responsive layout and automated accessibility checks. The Classic creator and website passed twenty-two layout checks, including invalid-source guidance. The source suite passed 108 tests, with one POSIX-only test skipped on Windows.

LunaFold, Vespera Shardfall and CoWork Gold were packaged with the final local converter, moved and renamed, then opened with fresh recipient profiles and runtime downloads blocked. Their original source fingerprints remained unchanged. A named HTML game fixture launched after its source was deleted. The existing Congressional Subpena Simulator desktop build was packaged with its game data; its moved EXE visibly opened the native menu and responded to a preparation-panel action. That native observation is a bounded UI check, not a full gameplay playtest. Its automatic shutdown report was interrupted, so the native result is recorded separately as manual window verification.

The native Windows creator passed create/open, remembered project, export receipts, opening from Recent apps, rejection of unknown receipt IDs and rejection of a foreign target before a save dialog. Rust and Python EXEs launched after source deletion with system toolchains unavailable. A separate source-deletion proof checked an installed Node dependency, asset and excluded dot-env file. Temporary receiving profiles and test copies were removed after retaining the resulting EXEs and records.

This iteration was qualified locally on Windows. macOS/Linux target choices explain matching-host requirements; they do not claim arbitrary cross-compilation. Routine pushes no longer trigger Actions. Pull requests and deliberate manual release checks retain their workflows. The website remains local and the preview is unsigned.

## Earlier evidence

The 0.12 interface preview adds twenty total designs and twelve utility views. Its focused Electron renderer smoke passed 54 layout checks and creation, cancellation and project-search behavior. Native engine compatibility evidence below is from earlier runs; the full cross-platform release matrix has not been repeated for this UI iteration.

The 0.9 interface adds native Electron design checks for 15 light/dark and responsive layouts, automated accessibility rules, horizontal overflow, creation/cancellation/errors, stale inspections, preview resizing and website controls. These use controlled fixtures. The native desktop matrix separately verifies actual app creation and launch. See [interface verification](INTERFACE.md).

Verification records apply to a particular build, source commit and environment. They do not establish universal application compatibility.

## Local Windows evidence

- 84 applicable Windows regression tests passed; one POSIX-only permission check is skipped on Windows and runs on Unix.
- Twenty plugin/integration tests passed for 0.8.1. Each adapter's generated configuration launches the actual MCP server, discovers tools/prompts and inspects a local project. Tests verify configuration/comment preservation, removal after unrelated edits, conflicts, invalid settings, linked paths, CLI inspection and automatic web output. This is protocol/adapter verification, not manual acceptance in every vendor UI.
- Fresh source hashing handles first-read cloud metadata changes with a bounded complete reread. A changing file still fails after three attempts. Cache identity and fresh permission checks retain their metadata/content requirements.
- Three actual project executables opened their app windows with zero extra setup/approval clicks, then stopped their managed processes. Original source fingerprints remained unchanged. These tests used an intermediate 0.8 development executable; final release binaries are gated independently by native matrix acceptance.
- The creator passed automated WCAG-tagged checks in light/dark themes at 320, 520 and 900 pixels, without horizontal overflow.
- A static web export rendered at 390, 768 and 1280 pixels. Its service worker controlled the app, and the app reloaded after its HTTP server stopped, with browser storage preserved and no Node bridge exposed.
- On one existing TypeScript project with 1,875 files and 805,820,396 bytes of content, cold hashing took 2,718 ms and the warm pass took 292 ms. Both produced the same fingerprint; the warm pass reread zero file contents. This 9.3-times measurement describes hashing on one Windows host, not whole-app launch speed.

Sanitized aggregate records are in `qa/`. Private project names, filesystem paths, screenshots and raw project logs are excluded from the repository and release assets. External credentials were disabled in project launch acceptance. Cloud authentication, scientific correctness and game mechanics were not validated.

## Native desktop matrix

[Build and exercise desktop apps](https://github.com/moonshineaitech/make-app/actions/workflows/cross-platform.yml) targets Windows x64, macOS ARM64/Intel and Linux x64/ARM64. Each job compiles its native launcher, checks SHA-256 vectors, runs applicable regressions/plugin tests/audits, builds the converter, creates an app through its UI, verifies actual tool output and shutdown, and packages its complete plugin archive.

Windows-specific tests are explicitly skipped on Unix. Packaging success and app-launch success are separate steps. A draft release can consume only a successful five-target run for the exact source commit. `BUILD-VERIFICATION.json` identifies the source SHA and native jobs attached to a release.

The 0.8.1 matrix additionally creates an app through the harness CLI without an explicit output path, launches that generated app, checks its actual output and verifies shutdown. The local Windows test passed against the previously verified compatible 0.8 converter; the release matrix repeats the flow with its freshly built converter.

## Open acceptance gates

Publisher signing/notarization, clean-machine acceptance, manual screen-reader/high-DPI review, and physical iPhone/iPad/Android testing remain open. Chromium viewport/offline checks do not certify Safari or physical mobile devices. A local app window does not prove authenticated cloud workflows.

The legacy native-permission smoke harness has an unresolved always-on-top assertion on the development Windows host. The release acceptance exercises the converter/generated-app flow; it does not certify every legacy native capability. Python/native SDK/framework coverage and OS requirements vary by project. Standalone desktop outputs include their project and dependencies; web exports do not execute native/backend code on phones.
