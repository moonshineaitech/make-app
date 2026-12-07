# Technical specifications

[Quick start](GETTING_STARTED.md) · [README](../README.md) · [Architecture narrative](HOW_IT_WORKS.md) · [Release evidence](../qa/release-validation-0.23.json)

This specification describes the implemented Unsloppable.io 0.32 source workflow. The [current local Windows qualification](../qa/local-validation-0.32.json) includes [explicit previous-app identity transfer](APP_UPDATES.md), [bounded archive read-ahead and safe output publication](EXPORT_RELIABILITY.md), [balanced compression](EXPORT_COMPRESSION.md), and the [dedicated receiver](COMPACT_EXPORTS.md). The [0.30.1 five-platform draft](../qa/native-qualification-0.30.1.json) and [0.23 public release](../qa/release-validation-0.23.json) remain separately pinned. Current source or documentation does not change already downloaded executables. New 0.32 native Mac/Linux binaries remain unqualified.

## Product contract

| Property | Behavior |
| --- | --- |
| Primary input | A local project folder, detected workspace target, supported entry file or completed native build |
| Configuration | Inference from existing project files; most supported projects need no Unsloppable.io configuration. Ambiguous targets need a selection |
| Inspection | Reads project metadata/source to identify a launch plan; does not install or execute project code |
| Desktop creation | Prepares a temporary snapshot, dependencies/runtime or compiled artifact, and a matching-host output |
| Execution during creation | Dependency installers, build scripts and engine export commands may execute under the user's account. The finished application is not automatically opened |
| Default GUI output | A collision-safe filename on Desktop; optional native save-location chooser |
| GUI Download app | Copies the completed local app into Downloads, or creates a complete Mac app ZIP there |
| CLI default output | A fresh filename in the sibling `Make App Outputs` directory; JSON `downloadFile` identifies the sharing file |
| Recipient requirements | Matching OS/architecture, sufficient disk space, applicable OS libraries, hardware and any app-specific external services/credentials |
| Source dependency | Current standalone exports do not require the original project folder or a Unsloppable.io installation |
| Publishing | Local creation/download never uploads a generated app or creates a store listing |
| License | Unsloppable.io source is MIT; bundled dependencies retain their licenses. Project assets/dependencies retain their own terms |

A desktop-runtime export includes its own app receiver derived from Unsloppable.io and opens the user's application directly. It does not require recipients to install the converter. A hosted-only coding session cannot access a laptop folder without a configured local bridge or worker.

## Desktop targets and formats

| OS / architecture | Public converter | Created app | Share using Download app | Native qualification |
| --- | --- | --- | --- | --- |
| Windows x64 | Portable `.exe` | Single `.exe` | Same EXE contents | `windows-latest` |
| macOS ARM64 | ZIP containing `Unsloppable.io.app` | Complete `.app` bundle | ZIP containing the entire generated `.app` | `macos-15` |
| macOS Intel x64 | ZIP containing `Unsloppable.io.app` | Complete `.app` bundle | ZIP containing the entire generated `.app` | `macos-15-intel` |
| Linux x64 | `.AppImage` | Executable `.run` | Same executable contents, with executable permission | `ubuntu-24.04` |
| Linux ARM64 | `.AppImage` | Executable `.run` | Same executable contents, with executable permission | `ubuntu-24.04-arm` |

The public target list does not include Windows ARM64, 32-bit desktops, native Android APKs or native iOS IPAs. Selecting a different target describes the required computer; it does not cross-compile arbitrary projects. Linux still needs the system libraries required by Electron and the project. These runner labels are qualification environments, not promises of a tested minimum OS version, RAM amount or every Linux distribution.

Static web output is a separate folder format for existing built public assets. HTTPS hosting is required for browser installation and service-worker offline caching. Native code, arbitrary backends, databases, authentication and touch/responsive behavior are not converted automatically. [Platform details](CROSS_PLATFORM.md).

## Project compatibility

Recognition means Unsloppable.io can infer some project structure. It does not prove that every framework variant can be packaged or run on every target.

| Adapter / input | Detection and preparation | Standalone boundary |
| --- | --- | --- |
| JavaScript / TypeScript | Package scripts, workspace/entry selection, common frontend/local-server/tool plans; lockfile-aware npm/pnpm/Yarn setup and a pinned TS runner where needed | Bundles compatible Node and supported dependencies. Native add-ons must match the receiving OS/CPU. A component file alone is not a complete frontend project |
| Static HTML / browser game | Local static assets, named HTML entry and multiple-entry selection | Desktop window with bundled assets; browser-only export needs an existing static build |
| Python | Supported single scripts and Python projects; `requirements.txt`, `pyproject.toml` or `setup.py` installation paths | Bundles private CPython and supported dependency files. Binary wheels, GUI libraries and OS dependencies can impose additional requirements |
| Rust | Cargo binary targets/workspaces or single `.rs` entries | Builds host executable artifacts; native system libraries and platform SDKs remain requirements |
| Go | Modules and supported single `.go` programs | Builds host artifacts; CGO/native dependencies can require additional libraries |
| C / C++ / CMake | Single-file compilation and recognized CMake executable targets; Zig/CMake/Ninja preparation where applicable | Includes the built executable/output assets; arbitrary external native-library discovery is not universal |
| C# / .NET | Recognized executable project/target; SDK preparation | Host-specific self-contained `dotnet publish`. Windows-only frameworks still require Windows; arbitrary mobile workloads are not included |
| Java | Plain source/main detection, class compilation and managed JDK | The plain-source/classpath adapter bundles Java. Maven/Gradle or service recognition alone does not guarantee standalone packaging; validate the selected plan |
| Completed native game | Recognized host executable and neighbouring assets, such as Godot PCK or Unity data | Includes those assets. Engine plugins, graphics drivers, native libraries and hardware remain application requirements |
| Godot 4 source | Matching editor/templates, host preset and temporary-copy import/export; configured SDK paths remain local | Windows headless export/save-read evidence is recorded. Linux export code exists but equivalent real-project qualification is not claimed here. Mac source packaging is explicitly refused pending a qualified bundle packager |
| Ruby | Script/Bundler discovery and live runtime setup paths | A standalone Ruby packaging adapter is not implemented; detection is not a portability claim |
| Docker / Unity editor source | May identify the project or external prerequisite | Docker needs an external engine and is refused for standalone export. Unity needs a completed engine build first |
| Shell-dependent commands | Can use supported host shells | A host shell or arbitrary command-line utility is not automatically made portable across OSes |

Libraries without runnable entries are identified rather than given invented launch commands. Review the detected requirements and any specific packaging refusal before distribution. Source entry points: [languages](../src/languages.cjs), [project recognition](../src/projects.cjs), [standalone preparation](../src/standalone-package.cjs), [compiled/interpreted preparation](../src/portable-languages.cjs), [Godot export](../src/godot-export.cjs).

## Packaging and launch architecture

```mermaid
flowchart LR
    P[Local project] --> I[Read setup and choose target]
    I --> S[Temporary snapshot and build preparation]
    S --> N[Eligible Windows native runner]
    S --> R[Desktop runtime and project payload]
    N --> F[Private finished app]
    R --> F
    F --> D[Download app or CLI downloadFile]
    D --> U[User uploads or shares manually]
```

1. Inspect the selected root/entry and infer a launch plan. Inspection is separate from execution authorization.
2. Prepare missing dependencies/build artifacts in a temporary snapshot when required. The original project remains preserved by the packaging workflow; build scripts still run with account permissions and are not filesystem-isolated.
3. Pack the project, required dependencies and managed runtime or supported compiled artifact. Known cache/secret exclusions apply.
4. Create the matching Windows/Linux launcher or complete Mac application bundle. Eligible Windows x64 native/Godot exports can omit the Electron runtime and use a small Rust runner.
5. First launch verifies/extracts the payload into private writable app storage and starts the app's own window, native process or console interface. Subsequent launches reuse a completed extraction.

Windows/Linux full exports carry a launcher, compressed payload, desktop runtime, embedded settings and a 96-byte footer containing lengths/hashes and a format marker. Native-only exports omit the desktop runtime. Mac bundles carry project metadata/payload in `Contents/Resources`, preserve relative framework links and use a local ad-hoc signature; publisher signing and notarization remain separate.

SHA-256 is used for payload/runtime/settings checks, extraction completion markers, download receipts and release assets. Checksums detect inconsistency against the expected bytes; they do not establish publisher identity or prove an app is safe. [Launcher source](../native/src/launcher.rs) · [Native runner source](../native/lean) · [Archive implementation](../src/bundle-archive.cjs).

## Private downloads

GUI download requests identify the current successful export or a local recent-export receipt. The renderer cannot supply an arbitrary filesystem path to the download operation. Existing different files are preserved; unchanged saved copies can be reused after identity/metadata and saved-file hash checks. A cancelled copy removes its temporary file and retains the original export.

Windows/Linux downloads stream a copy of the finished executable with a SHA-256 receipt. Mac downloads use the system `ditto` archiver to preserve the complete bundle, resource metadata and internal links. The Mac guard reads raw files, treats `app.asar` as an opaque archive, checks link containment and compares actual contents/permissions before and after archiving. Transient inode/ctime metadata is not a content change.

The local history stores download path, size, hash and source identity data. It is not published, and copying the finished app does not copy the author's recipient profile. GUI **Download app** saves in Downloads; CLI `downloadFile` can point directly at the created output, including a generated ZIP on Mac. [Download implementation](../src/download-export.cjs).

## Coding-tool contract

The complete platform bundle contains Node, the converter, a reusable skill, installers, CLI and stdio MCP server. Only `path` is required for `make_executable`; `target`, `output` and `format` (`desktop` or `web`) are optional. Explicit output paths must be new and absolute.

| Tool | Input | Result / effect |
| --- | --- | --- |
| `inspect_project` | `path`, optional `target` | Detected setup/targets/requirements; no execution or environment values |
| `list_projects` | Empty object | Saved local Codex projects; other harnesses can pass arbitrary chosen roots |
| `make_executable` | `path`, optional `output`, `target`, `format` | Creates output and returns structured JSON; preparation may run build/setup code |
| `open_project` | `path` | Opens the converter with a source selected; does not launch the project |

Desktop result fields include `executable`, `downloadFile`, `appId`, `standalone`, `requiresExistingProjectFolder: false`, `requiresAppDockInstallation: false`, `applicationStarted: false`, `private: true` and `published: false`. `executionStarted` can reflect packaging preparation; it is not the same as starting the finished application. Web output has a separate contract. MCP tools return text JSON plus structured content; errors set `isError`. CLI failures use a nonzero status.

MCP uses stdio, without a hosted relay or unauthenticated remote execution endpoint. Client trust/enablement controls still apply. The generic CLI/MCP route is not evidence that every vendor UI or hosted harness has been manually qualified. [Harness setup and examples](HARNESSES.md).

The published 0.23 coding-tool archives contain some legacy help/tool-description wording about source-folder dependency and creation not executing code. The validated packaging contract above is authoritative; current source descriptions are corrected. The published binary/archive hashes remain unchanged.

## Identity, writable storage and backups

| Data | Contract |
| --- | --- |
| App identity | Persistent local UUID per real project root and selected adapter/target; older matching exports can be adopted |
| Author registry | Local to the authoring computer; no identity file is written into the source project |
| Managed writable data | `MAKE_APP_DATA_DIR` and `APPDOCK_APP_DATA`, separate from versioned code |
| Browser storage | Stable partition; local-server apps use a persisted loopback origin |
| Windows extracted code cache | `%LOCALAPPDATA%/MakeApp/apps/<app-id>/b-<hash-prefix>`; full SHA-256 completion marker still required |
| Managed profile | Under the OS app-data location: `AppDock Apps/<app-id>`, or `Make App Projects/<app-id>` on Mac |
| Framework saves | May live outside the managed profile, such as Godot `user://`; use framework-specific backup instructions |
| Backup | `.makeapp-data` archive of managed data/browser profile, excluding regenerable bundles/caches; close the app first |
| Restore | Validates app identity/hash, rejects redirected entries and retains the previous profile |
| Updates | Rebuild can retain identity; arbitrary project-relative file migration, schema migration, updater distribution and executable rollback are not automatic |

A project that writes into its versioned extracted `.data` directory is not guaranteed to keep those writes across a changed payload. Use the managed data variables or documented framework storage. A moved source root/new author computer may receive a different identity. A shared app can contain source code; a profile backup can contain sessions/credentials. Keep backups private. [Full storage contract](APP_DATA.md).

## Limits and resource planning

| Limit / requirement | Implemented boundary |
| --- | --- |
| Windows finished single file | At most 2 GiB; oversized output is refused |
| Bundled converter runtime in Windows/Linux full export | At most 512 MiB |
| Core archive guardrails | 32 GiB uncompressed payload and 500,000 entries |
| Mac Download app traversal | At most 100,000 bundle entries |
| Recent exports | Up to 20 local receipts; clearing receipts preserves output files |
| Free extraction space | Uncompressed payload plus a 64 MiB safety allowance is checked where filesystem statistics are available |
| Windows/Linux download copy space | Source file size plus a 16 MiB safety allowance is checked where available |
| Temporary disk use | Source snapshot, build dependencies/artifacts, compressed output, recipient extraction and optional Downloads copy can coexist |
| Build network | May contact SDK publishers/package registries; completed supported exports carry their required runtime |
| Offline functionality | Depends on the app. A bundled runtime does not make remote APIs, authentication or databases work offline |

These are guardrails, not qualified maximum-project sizes or performance promises. There is no published universal minimum RAM, CPU or OS-version guarantee. Converter sizes and SHA-256 values are recorded per release; app size depends on runtime, dependencies and project assets.

Common exclusions include `.git`, `.env*`, common private-key/credential files, editor/agent histories, `.data`, `.appdock`, `.godot`, virtual environments and common caches. Known ignored release/scratch folders can be omitted while required runtime/build assets are preserved. Custom secret files or credentials embedded in source/built assets can still remain: review the app before sharing. [Filter implementation](../src/standalone-package.cjs).

## Coding-tool contract

The same local service powers the stdio MCP server and JSON CLI. The independent Codex plugin also supplies a `run-project` skill. No Unsloppable.io relay or public execution endpoint is required.

| MCP tool | Required input | Optional input | Purpose |
| --- | --- | --- | --- |
| `inspect_project` | `path` | `target` | Read setup/requirements without installation or execution |
| `list_projects` | None | None | Discover saved local Codex projects |
| `make_executable` | `path` | `output`, `target`, `format` (`desktop` or `web`) | Prepare a new local app/export; explicit output must be a new valid matching-host path |
| `open_project` | `path` | None | Open the converter with the project selected, without starting the project |

Relevant desktop result fields include `executable`, `downloadFile`, `appId`, `standalone`, `requiresExistingProjectFolder`, `requiresAppDockInstallation`, `private`, `published`, `applicationStarted` and `preparationExecuted`. Current desktop creation returns `standalone: true`, source/converter requirements `false`, `private: true`, `published: false`, and `applicationStarted: false`. `executionStarted` can reflect setup/build preparation; it must not be interpreted as proof that no project code ran.

CLI commands are `inspect`, `make`, `open`, `projects`, `mcp`, `connect`, `disconnect`, `status` and `config`. Inspection/creation return JSON; failures use a nonzero status. The MCP server returns structured content or a tool error. Explicit `target` identifies a detected entry; it is not an OS cross-compilation switch.

The published 0.23 coding-tool archive has some legacy tool/help wording about source dependence and creation execution. The standalone/source-preservation contract above is the validated behavior. Those descriptions are corrected in current source; a documentation update does not replace already-published binary archives.

[Codex guide](CODEX.md) · [Harness configuration and commands](HARNESSES.md) · [Service implementation](../integrations/codex/server/service.cjs) · [MCP schema](../integrations/codex/server/index.cjs).

## Implementation stack and development requirements

| Component | Checked-in version / implementation |
| --- | --- |
| Desktop runtime | Electron 45.5.0; electron-builder 26.18.0 |
| Desktop UI | Local HTML/CSS/JavaScript; twenty Aero themes and Classic; sandboxed/context-isolated renderers with scoped IPC |
| Native helpers | Rust, 2021 edition; launcher/process supervisor and Windows native-only runner |
| Native-only dependencies | `flate2`, `serde_json`; exact resolved versions in `native/lean/Cargo.lock` |
| Terminal | `@xterm/xterm` 6.0.0, `@xterm/addon-fit` 0.11.0, `node-pty` 1.1.0 |
| Project TOML | `smol-toml` 1.9.1 |
| Coding-tool server | `@modelcontextprotocol/server` 2.4.0, Zod 4.6.7, `jsonc-parser` 3.3.1 |
| Source development | Node.js 24 recommended and used in CI; root package minimum 22.12.0. Rust and host native build dependencies are needed for helper/package builds |
| Runtime SDKs | Selected from the project's requirements and host OS/CPU; exact archives/checksums are resolved by the managed toolchain code |

Lockfiles and release CycloneDX SBOMs are the dependency inventory. The small native runner's package version is independent of the Unsloppable.io product version. There is no React web framework, cloud backend or external model API needed for the converter's core workflow. [Development guide](DEVELOPMENT.md) · [Notices](../THIRD_PARTY_NOTICES.md).

## Security, lifecycle and evidence

Project code runs with account permissions. Renderer sandboxing, scoped IPC, safe archive paths, checksum checks, common-secret filters and native download gesture/origin policy reduce specific risks; they do not sandbox project code. Windows Job Objects and Unix process groups manage owned process lifetime; independently daemonized Unix children can escape a process group.

**Check launch** runs a temporary receiving instance under the account, validates initial page/process/tool startup and stops its instance. It is bounded and cancellable, but can contact the app's services. It does not prove full business functionality, gameplay, credential access, GPU behavior or every SDK/framework combination.

The 0.23 release has five successful native target jobs and source/interface verification for the exact binary source SHA. `BUILD-VERIFICATION.json` is a verification receipt, not a reproducible-build or publisher-attestation certification. Signing/notarization, broader clean-machine coverage, physical mobile testing and manual screen-reader/high-DPI acceptance remain separate gates. [Validation](VALIDATION.md) · [Security](../SECURITY.md) · [Privacy](../PRIVACY.md) · [Release process](RELEASING.md).

## Recipient runtime settings

Version 0.29 exports can carry validated setting names from requiredEnv and bounded example files. A trusted native settings document provides masked input, encrypted or session-only storage, explicit reset recovery and restart. Values are not added to export metadata. This applies to runtime environment variables, not browser build-time substitution or API-account provisioning. [Full behavior and limits](RECIPIENT_SETTINGS.md).


## Build and local-launch recovery

`diagnose_project_failure({path, message, log?, operation?, target?})` reads project metadata and supplied output, without running commands or calling an AI. It returns a redacted report, observed signature, confidence, suggested steps, detected commands for review and an agent repair prompt. Unknown causes remain unknown.

`check_executable({path})` runs the explicitly selected standalone export in a temporary receiving profile. It checks initial startup, stops that test instance and cleans up. The app may contact its services. The same operation is available as `make-app check /absolute/path/to/App`. Failed checks return recovery; successful packaging alone reports `verificationStatus: "not-run"` and `readyToShare: false`. Startup success does not establish full functionality. See [failure recovery](FAILURE_RECOVERY.md).
