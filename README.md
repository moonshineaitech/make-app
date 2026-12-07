# Unsloppable.io

Formerly **Make App**. Same local packaging tool, now with a new glass U identity. The repository, plugin ID (`make-app`), existing save locations and export formats stay compatible. Version 0.26 introduces the rebrand; older published downloads still display Make App.

**Turn a supported project folder into a desktop app you can open and share.**

Choose your project. Unsloppable.io detects its setup, prepares supported dependencies and saves a standalone desktop app. Click **Download app** to get your finished file, then upload it yourself to Gumroad, your website or another download host. Recipients do not need Unsloppable.io or the original project folder.

**Free · MIT licensed · Local execution · No Unsloppable.io account or API key**

Already made a small app or game with Codex or another coding tool? Unsloppable.io packages that existing project into a finished file: an EXE on Windows, an app bundle on Mac, or an executable on Linux. You can try the included [Glass Notes starter](docs/GETTING_STARTED.md#try-a-starter-first) before using your own project.

**Unsloppable.io** is the packaging tool. **Your exported app** is the separate file you create. The optional **Creator Kit** has separate Windows, macOS and Linux downloads with matching native builds, examples and guides; it does not unlock paid software features. Unsloppable.io does not write a new game from a text prompt or host an online store.

**Current source and coding integration: 0.35.0.** Failed builds and local launches now provide evidence-based next steps and a **Copy repair prompt** handoff for Codex, Claude Code, Cursor or another coding tool. The original source is repaired and verified before a new export; unknown causes remain explicitly unknown. [Build and launch recovery](docs/FAILURE_RECOVERY.md).

 Turn on **Export → Create a ZIP for sharing** to save a ZIP beside the finished desktop app. The native app stays available for opening; recipients extract the ZIP and open the app inside. The option is shared by all twenty Aero designs and Classic, and remembers your choice. [ZIP exports and OS support](docs/ZIP_EXPORTS.md).

The preceding 0.33 converter passed native packaging and app-launch checks on Windows x64, macOS Apple silicon and Intel, and Linux x64 and ARM64. Each desktop target is built on its matching OS and CPU; selecting another target explains which download to use. The 0.34 ZIP checks passed on all five runners. The 0.35 checks additionally exercise intentional build and local-run failures and the standalone repair window. Current qualification is recorded by the linked native workflow, rather than inferred from the source version. These are unsigned previews. [Native builds](https://github.com/moonshineaitech/make-app/actions/workflows/cross-platform.yml).

Your coding agent can improve the actual project's design, workflows and capabilities before packaging. The `improve-project` skill tracks source changes and behavior/visual checks before an optional guarded export. [Project improvement](docs/PROJECT_IMPROVEMENT.md) · [Keep saves when updating](docs/APP_UPDATES.md).

<details>
<summary>Earlier development versions and qualification</summary>

**Previous development: 0.31.1.** Create app now reads small project files ahead automatically and saves outputs through private staging folders. Existing files are preserved when creation collides or fails; cancellation keeps a download that has already completed. The [Windows creator and real-project checks](qa/export-reliability-0.31.1.json) passed locally, including retained app identity and saved data. File contents and compression choices stay compatible. This is a local unsigned Windows preview; new Mac/Linux binaries remain separate. [Behavior and measured scope](docs/EXPORT_RELIABILITY.md).

**Previous development: 0.31.0.** Desktop exports now use balanced compression automatically. Choose balanced, faster creation or maximum compression in Export; all twenty Aero designs plus Classic share the same controls. A fresh private application with the same project payload measured 471.5 MB before and 444.8 MB after, retaining its app identity and saved data. This is one measured project, not a universal size promise. The [Windows creator](qa/local-validation-0.31.json), real CLI, [compression and scoped real-project checks](qa/export-compression-0.31.json) passed locally. Photographic resize updates are batched per frame. New 0.31 Mac/Linux binaries and signing remain separate gates; the qualified 0.30.1 five-platform draft and Gumroad kit stay preserved. [Profiles, measurements and format](docs/EXPORT_COMPRESSION.md).

**Previous development: 0.30.1.** The [raw-bundle integrity fix](docs/RELEASE_NOTES_0.30.1.md) makes Electron use the same file bytes as the build-time receiver manifest. The Windows 0.30 measurements and local files below remain separately pinned. Desktop-runtime exports automatically use a smaller app receiver, with opening, console/terminal controls and recipient settings. Creator views, artwork and examples are omitted from each receiver; all twenty Aero designs plus Classic remain in the creator. A controlled Notes export with identical project data was 18.4% smaller than the previous full-runtime export. The creator download is larger once because it includes both runtimes. Project dependencies and assets are not reduced. [Export size and build details](docs/COMPACT_EXPORTS.md) · [Windows evidence](qa/local-validation-0.30.json) · [Real-project checks](qa/real-projects-0.30.json). The [0.30.1 native preview](qa/native-qualification-0.30.1.json) passed Windows x64, both Mac CPUs and both Linux CPUs on the same frozen commit, plus the full source/interface workflow. The five-platform release remains a maintainer draft; public downloads below still refer to 0.23. Publisher signing, physical-device checks and complete real-app workflows remain open. The [optional Gumroad kit](qa/gumroad-kit-0.30.1.json) is now a separately prepared 0.30.1 Windows draft.

**Previous development: 0.29.1.** Exported runtime apps offer an in-app screen for their own required settings, optional example-file names, encrypted or session-only storage and an App settings menu. Unreadable saved credentials can be reset while retaining their previous file. Existing app identity and saved work remain separate. The 0.29.1 hardening patch redacts errors before saving or showing them and protects bundled runtime settings. Rebuild older exports to add the feature. [Settings and scope](docs/RECIPIENT_SETTINGS.md) · [0.29.1 qualification](qa/local-validation-0.29.1.json). The earlier [0.29.2 branding kit](docs/RELEASE_NOTES_0.29.2.md) retained the tested 0.29.1 runtime; it is superseded by the independently verified 0.30.1 seller draft.

**Previous development: 0.27.** The [local Windows qualification](qa/local-validation-0.27.json) passed the creator and standalone workflow with all 402 packaged runtime/template/assets matched to source. It adds the native lifetime fix and post-compilation runner selection. A [controlled Rust GUI fixture](qa/native-fixture-0.27.json) produced a 1.66 MB native export versus 158.20 MB with the desktop runtime forced on; this is one fixture, not a general export-size guarantee. New Mac/Linux binaries and public release publication remain separate.

**Previous development: 0.28.1.** Desktop exports show a creation-time source check and **Rebuild latest**. The [local Windows qualification](qa/local-validation-0.28.json) passed creation, rebuild, download and reopening with the same app identity and retained recipient data; all 405 packaged runtime/template/assets matched source. A [real Godot export](qa/real-source-review-0.28.json) detected six edits after capture, preserved that notice in the app descriptor and passed headless startup. Large or linked projects can have incomplete checks, which are labeled explicitly. [Source-check scope](docs/SOURCE_REVIEW.md). The prepared Gumroad kit now uses 0.28.1 with the refreshed Unsloppable.io glass identity. Its [Windows qualification](qa/local-validation-0.28.1.json) checked all 405 packaged assets and passed creation, rebuild, download, opening and retained recipient data. It remains a local unsigned Windows draft; new Mac/Linux binaries and public binary releases are not qualified by that kit.

</details>

[Quick start](docs/GETTING_STARTED.md) · [Technical specifications](docs/TECHNICAL_SPECIFICATIONS.md) · [Codex](docs/CODEX.md) · [Other coding tools](docs/HARNESSES.md) · [All documentation](docs/README.md)

![Unsloppable.io creator interface preview with sample projects](marketing/unsloppable/assets/creator-midnight.png)

<a id="direct-downloads"></a>
<a id="choose-your-download"></a>

<a id="download-make-app"></a>

## Download Unsloppable.io

**Current release: [0.23.0](https://github.com/moonshineaitech/make-app/releases/tag/v0.23.0), public preview.** Builds are unsigned; Mac builds are not Apple notarized. Native acceptance passed for all five targets below. [Evidence and remaining gates](docs/VALIDATION.md).

**Windows native-export fix in 0.27:** small-runner GUI/game exports produced by versions 0.22–0.26 could close immediately during a normal launch. Their short startup probe did not cover the failing wait path. Rebuild affected app files with the corrected 0.27 converter; updating the converter alone cannot change an EXE already shared. This issue concerns the small native runner, not every Electron-based export. [Fix and qualification scope](docs/NATIVE_EXPORTS.md).

Earlier changes include the [0.26 rebrand and Windows qualification](qa/local-validation-0.26.json), [0.25 build review](qa/local-validation-0.25.json) and [0.24.1 window-fit improvements](qa/local-validation-0.24.1.json). [Rebrand compatibility](docs/REBRAND.md) · [Gumroad drafts](marketing/unsloppable/README.md) · [0.24 draft qualification](qa/release-validation-0.24.json).

| Your computer | Download the app | Optional Codex / CLI / MCP bundle |
| --- | --- | --- |
| Windows · Intel / AMD x64 | [EXE · 137.7 MB](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-Windows-x64.exe) | [Windows ZIP](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-Codex-Plugin-Windows-x64.zip) |
| Mac · Apple Silicon | [App ZIP · 143.9 MB](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-macOS-arm64.zip) | [Mac ARM64 bundle](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-Codex-Plugin-macOS-arm64.tar.gz) |
| Mac · Intel | [App ZIP · 148.0 MB](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-macOS-x64.zip) | [Mac Intel bundle](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-Codex-Plugin-macOS-x64.tar.gz) |
| Linux · Intel / AMD x64 | [AppImage · 152.9 MB](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-Linux-x64.AppImage) | [Linux x64 bundle](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-Codex-Plugin-Linux-x64.tar.gz) |
| Linux · ARM64 | [AppImage · 154.2 MB](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-Linux-arm64.AppImage) | [Linux ARM64 bundle](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-Codex-Plugin-Linux-arm64.tar.gz) |

No GitHub account is needed. Choose the build matching your OS and processor. On Mac, extract the ZIP and open **Unsloppable.io.app**. On Linux, allow the AppImage to run as a program. **Code → Download ZIP** contains source for developers; use the release downloads above to run the app. [Opening instructions and checksum verification](docs/GETTING_STARTED.md).

<a id="start-here"></a>

## Create your first app

1. **Open Unsloppable.io** and choose a project folder, a supported entry file, or a saved Codex project.
2. **Review the detected setup.** If several runnable targets exist, choose the app you want. Most supported projects need no Unsloppable.io configuration.
3. **Click Create app.** Unsloppable.io prepares a temporary snapshot and saves a fresh app on your Desktop. Build/dependency scripts may run during this step; your source folder is preserved.
4. **Click Open app** to use it. For an optional startup check, use **Export → Check launch**; it opens and stops its own temporary test instance.
5. **Click Download app** to save a shareable copy in Downloads. Upload that file manually wherever you distribute your app.

Generated apps stay local and private. Unsloppable.io does not create a Gumroad listing, upload a project, or publish a generated app automatically. Each recipient keeps their own application data. Review included source/assets and test your app before sharing.

| Built on | Saved desktop app | File to distribute |
| --- | --- | --- |
| Windows x64 | `Your App.exe` | The EXE from **Download app** |
| Mac ARM64 or Intel | `Your App.app` | The complete app ZIP from **Download app** |
| Linux x64 or ARM64 | `Your App.run` | The executable from **Download app** |
| Static web output | A new folder of built public assets | Upload the folder to an HTTPS host |

Build desktop apps on the matching OS and processor. Unsloppable.io does not cross-compile arbitrary projects. Phones/tablets can use compatible hosted static web exports; native Android APK and iOS IPA export are not included.

<a id="languages-and-setup"></a>

## What you can build

Detection and standalone packaging are separate capabilities. The table describes the implemented paths; framework-specific requirements still apply. [Detailed compatibility and limits](docs/TECHNICAL_SPECIFICATIONS.md#project-compatibility).

| Project | Standalone packaging |
| --- | --- |
| TypeScript / JavaScript | Bundled Node, supported package scripts and dependencies; npm, pnpm and Yarn setup |
| HTML / browser games | Local assets in a desktop window; single named HTML files and multiple-entry selection |
| Python | Bundled CPython and supported dependency installation; console, web and recognized GUI/game entries |
| Rust | Cargo executable targets or single-file programs compiled for the host |
| Go | Executable modules and single-file programs compiled for the host |
| C / C++ | Supported single-file and CMake executable builds; native libraries may need separate setup |
| C# / .NET | Recognized executable projects published self-contained for the host; platform-specific frameworks keep their requirements |
| Java | Plain-source/classpath adapter with bundled Java runtime; Maven/Gradle recognition is not a universal standalone adapter |
| Exported native games | Recognized executable with its neighbouring assets; build must match the host |
| Godot 4 source | Temporary-copy export with a matching editor and templates; Windows headless evidence is recorded. Mac source packaging remains unqualified |
| Ruby, Docker, Unity editor source | Detection does not establish standalone support: Ruby/Docker standalone packaging is unavailable; Unity needs a completed engine export |

No Unsloppable.io account or API key is required. Your project may still need its own credentials, servers, databases, OS libraries, GPU or hardware. Packaging and generated apps run under your account; use trusted projects. [Security](SECURITY.md) · [Privacy](PRIVACY.md).

## Use it from Codex or another coding tool

For Codex, download the matching coding-tool bundle above, extract it to a folder you will keep, run **Install Codex Plugin**, then open a new chat:

> Make a desktop app for this project and give me the finished download file.

The bundle includes Node and the converter. Codex itself must already be installed. This independent local integration is not an approved OpenAI Directory listing. [Install, update and uninstall](docs/CODEX.md).

For Claude Code, Cursor, VS Code/Copilot, Gemini CLI, OpenCode or a single Codex project, use the bundle's **Connect Coding Tool** script. Generic local harnesses can use stdio MCP or the bundled CLI. Hosted-only chats need a local bridge or explicitly configured worker. [Harness setup and commands](docs/HARNESSES.md).

```powershell
# From the extracted Windows coding-tool bundle:
& '.\Unsloppable.io.cmd' inspect 'C:\Projects\My App'
& '.\Unsloppable.io.cmd' make 'C:\Projects\My App'
```

CLI creation returns JSON with `downloadFile`. Without `--output`, it uses a fresh filename in the sibling **Make App Outputs** folder. It prepares the app without opening the finished application or publishing it. [Tool inputs, results and source entry points](docs/TECHNICAL_SPECIFICATIONS.md#coding-tool-contract).

## Keep working comfortably

- **Projects:** saved local folders, search, entry-file selection and automatic setup detection.
- **Export:** OS/CPU choices, save location, Godot SDK selection, Download app and Check launch.
- **Recent apps:** open, download, show the saved file, reconnect a moved export and inspect the last startup check.
- **Saves:** stable local app identity and browser origin; managed data backup/restore, with the previous profile retained.
- **Appearance:** twenty Frutiger Aero designs plus Classic, twelve shared utility views, compact spacing, readable controls and reduced-motion preferences.

[Full workflow guide](docs/GETTING_STARTED.md) · [Identity, saves and backup limits](docs/APP_DATA.md) · [Themes, motion and local website](docs/INTERFACE.md).

![The original ten designs](docs/assets/make-app-themes.png)

The Original and Studio collections are both retained, including their artwork and complete app views. [Original screens](docs/assets/make-app-originals.jpg) · [Studio collection](docs/assets/make-app-studio.jpg) · [Workspace](docs/assets/make-app-workspace.jpg).

<a id="verification-and-limits"></a>

## Verification and release contents

The published 0.23 release passed native converter creation, private app downloads, repeated-download reuse, receipt persistence, opening, fresh-profile bundled-runtime startup, source removal/relocation and simultaneous-app acceptance on all five desktop targets. This does not certify every language/framework combination, complete gameplay, physical devices or authenticated services.

Release assets include the five converters, five complete coding-tool bundles, per-platform SHA-256 lists, CycloneDX dependency inventories, platform manifests and `BUILD-VERIFICATION.json`: **26 files in total**. [Exact source and asset hashes](qa/release-validation-0.23.json) · [Native acceptance run](https://github.com/moonshineaitech/make-app/actions/runs/46302089519) · [Source/interface run](https://github.com/moonshineaitech/make-app/actions/runs/46302091206).

Publisher signing, Apple notarization, broader clean-machine/library testing and manual accessibility acceptance remain open. The [validation record](docs/VALIDATION.md) separates current release evidence from earlier real-project checks.

## Creator Kit and launch materials

The app and starter source are free. The optional Windows Creator Kit organizes two runnable examples, three editable starters and practical guides. Its Gumroad listing is still a draft; no checkout URL is published here. Use the [free downloads above](#download-make-app) to get Unsloppable.io now.

The repository includes the latest [first-time buyer guide](marketing/QUICKSTART.md), [buyer FAQ](marketing/BUYER-FAQ.md), [draft listing](marketing/GUMROAD-LISTING.md), [launch copy](marketing/LAUNCH-COPY.md) and [campaign images with editable layouts](marketing/README.md). Private project exports and customer data are not included.

## Get help or contribute

If Create needs attention, click it to open the project/target guidance. For failures, expand build details or use **Copy details**. Redact personal paths, keys and private source before posting.

- [Troubleshooting](docs/GETTING_STARTED.md#troubleshooting)
- [Report a bug](https://github.com/moonshineaitech/make-app/issues/new?template=bug.yml) · [Request a feature](https://github.com/moonshineaitech/make-app/issues/new?template=feature.yml)
- [Contributing](CONTRIBUTING.md) · [Development and repository map](docs/DEVELOPMENT.md) · [Release process](docs/RELEASING.md)
- [Security reports](SECURITY.md) · [Privacy](PRIVACY.md) · [Third-party notices](THIRD_PARTY_NOTICES.md) · [MIT license](LICENSE)

For source development, use Node.js 24, the checked-in lockfiles and the native build tools described in the development guide. Routine documentation changes do not require dispatching a new native release workflow. Public downloads are versioned; the release evidence identifies their exact binary source commit.
