# Development and repository guide

[README](../README.md) · [Technical specifications](TECHNICAL_SPECIFICATIONS.md) · [Contributing](../CONTRIBUTING.md) · [Releasing](RELEASING.md)

## Choose source or a finished download

Use [release downloads](https://github.com/moonshineaitech/make-app/releases/tag/v0.23.0) to run Unsloppable.io. GitHub's **Code → Download ZIP** is source and does not contain the finished converter or complete plugin runtime. Native binaries belong in Releases, not commits.

For development, use Node.js 24 and the checked-in npm lockfiles. The root package declares Node >=22.12.0; CI uses 24. Rust is required for native helpers. Windows build scripts can prepare a private Rust toolchain; Unix scripts use installed `rustc`. Host build tools, and Python/C++ prerequisites for native terminal components where applicable, may also be required. Linux graphical acceptance needs a desktop session or Xvfb.

```sh
git clone https://github.com/moonshineaitech/make-app.git
cd make-app
npm run setup
npm ci --prefix integrations/codex
```

`setup` installs the locked dependencies without hooks, prepares a reviewed build-tool compatibility adaptation, then runs native install hooks. This ordering matters on Linux, where the terminal module builds from source. Electron downloads its checked binary on first use. Do not substitute an unprepared `npm ci` for the root setup command. The plugin has a separate lockfile and continues to use `npm ci --prefix integrations/codex`.

### Build dependency security

The 0.24 build locks `cross-spawn` to 7.1.2 in both the converter and plugin lockfiles, the builder's modern `minimatch` consumers to 11.0.10, and `tar` to 8.1.2. These resolve the advisories caught by the release audit. Both full audits remain enabled, including development dependencies.

The pinned builder still expects tar 7. Its file-based archive operations also work with tar 8, but node-gyp 12.4.0's streamed header installer requires an adaptation. `scripts/prepare-build-tools.cjs` verifies exact versions and the complete normalized installer SHA-256 before changing that one call to tar 8's async-input API. It preserves the checksum transform, header filter, warning handler and rollback behavior. An unknown installer fails setup for review; rerunning preparation is safe. Remove this adaptation when a reviewed upstream node-gyp update provides native tar 8 support.

Regression tests exercise real builder extraction and node-gyp header downloads against a local server, including checksum mismatch and traversal rejection. These checks supplement the five native target builds; passing an advisory audit alone does not establish production readiness.

## Build and verify on the current host

The 0.30 build script creates the dedicated receiver first, validates its manifest and embeds it in the creator. Build on the matching native OS and CPU. Repeat builds replace only recognized receiver output. [Receiver and repair details](COMPACT_EXPORTS.md).

```sh
npm run public:check
npm run build:supervisor
npm run build:launcher
npm run build:native-runner
npm test
npm run build:plugin
npm run test:plugin
npm run build -- --publish never
node scripts/desktop-acceptance.cjs
```

On Linux, run packaged graphical acceptance in a desktop session or use:

```sh
xvfb-run -a node scripts/desktop-acceptance.cjs
```

`build:supervisor` is Windows-specific. `build:native-runner` builds the small Windows x64 runner and is a no-op on other hosts. `build:launcher` produces the matching Windows/Linux native helper. The Mac packager preserves a complete application bundle instead.

`npm run build` selects the host's converter target. Native outputs are built/tested on their corresponding OS and architecture; renaming an output is not cross-compilation. Build products normally go under `release/`.

## Check the interface or local website

```sh
npm run preview:site
npm run build:site
npm run test:design
npm run test:usability
```

The browser preview uses clearly labeled sample projects. It cannot package real desktop apps or access local folders. The website build writes `web-dist/`; it does not publish the site. The other targeted renderer commands are `test:aero`, `test:views`, `test:originals` and `test:motion`. Use the checks relevant to the change. [Interface details](INTERFACE.md).

## Repository map

| Path | Responsibility |
| --- | --- |
| `src/main.cjs` | Desktop lifecycle, trusted IPC, creator actions and direct app opening |
| `src/ui/` | Shared creator, utility screens, themes, motion and local website |
| `src/core.cjs`, `src/projects.cjs`, `src/languages.cjs` | Detection, project plans and language/entry recognition |
| `src/standalone-package.cjs`, `src/portable-languages.cjs` | Temporary snapshots, dependency preparation and bundled/compiled runtime contracts |
| `src/executable.cjs`, `src/mac-app.cjs` | Finished executable or application-bundle creation |
| `src/godot-export.cjs` | Godot editor/template discovery and source export |
| `src/download-export.cjs`, `src/creator-outputs.cjs` | Private sharing files, checksums and local export/download receipts |
| `src/app-identity.cjs`, `src/stable-origin.cjs`, `src/profile-data.cjs` | Identity, browser-origin continuity and closed-app backup/restore |
| `native/src/`, `native/lean/` | Rust launchers, process supervision and small Windows native runner |
| `integrations/codex/` | Local service, stdio MCP tools, CLI, skill, installers and harness adapters |
| `examples/` | Public runnable fixtures and original creator-kit starter projects |
| `test/`, `scripts/` | Regression/integration/renderer/native acceptance, packaging and release tooling |
| `qa/` | Sanitized versioned qualification evidence; avoid committing private runtime reports |
| `.github/` | Pinned workflows, issue forms and contribution template |
| `PUBLIC_SOURCE_MANIFEST.json` | Source-file size/hash inventory, excluding itself; not a signing certificate |

The package name and some internal paths still use **AppDock**, the earlier implementation name. The public product is **Unsloppable.io**; do not rename persistent app-data paths casually.

## Integration development

From source, run `node integrations/codex/scripts/make-app.cjs --help`. Inspection can be used without a built converter. Native creation requires a compatible packaged converter; set `APPDOCK_BUILDER` to its path when developing. Complete release bundles already include the converter and Node.

The stable external boundaries are JSON CLI and stdio MCP. The internal `server/service.cjs` interface should remain paired with its own bundle version. [Commands and adapters](HARNESSES.md).

To package a complete release bundle, provide `APPDOCK_PLUGIN_NODE` and `APPDOCK_PLUGIN_BUILDER`. On Mac, also provide `APPDOCK_CONVERTER_ASSET` for the finished converter ZIP. `npm run package:release` creates the platform archive, checksums and manifest; the CI packager also creates dependency inventories. [Exact release sequence](RELEASING.md).

## Change and review expectations

Keep source inspection read-only. Packaging may execute declared setup/build scripts in a temporary snapshot, so describe it accurately. Use executable/argument arrays, preserve unrelated configuration/comments and keep logs free of credentials and private paths.

Add a minimal public fixture for a new adapter and test actual creation/launch where necessary. Recognition alone does not establish portability. Native acceptance tests own and stop only their test instances. Keep unrelated user apps open.

Run tests appropriate to the change. For documentation, verify relative links/anchors, commands, release asset names/checksums and the public-source scan. Do not dispatch the native GitHub matrix for every documentation edit. A new binary release requires native and source/interface qualification for its exact source commit.

Before sending a PR, explain the concrete problem, resulting behavior, validation and material limits. Do not commit private projects, generated user apps, raw private reports, credentials or large release binaries. See the [bug form](../.github/ISSUE_TEMPLATE/bug.yml), [PR template](../.github/pull_request_template.md), [security policy](../SECURITY.md) and [license](../LICENSE).
