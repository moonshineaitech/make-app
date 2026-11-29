# Contributing

Make App is a local desktop converter with public Windows x64, Apple Silicon Mac, Intel Mac, Linux x64 and Linux ARM64 preview builds. Small, focused changes with a minimal public reproduction are welcome. A passing generic desktop check does not qualify every language/framework on every host.

Read the [development guide](docs/DEVELOPMENT.md) for dependencies, build commands and the repository map, and the [technical specification](docs/TECHNICAL_SPECIFICATIONS.md) for the packaging/data contracts. Use Node.js 24 and the checked-in lockfiles. Native helper builds require Rust and matching host build dependencies.

## Before a pull request

Describe the concrete trigger, changed behavior and remaining limits. Run the checks relevant to the change:

| Change | Useful verification |
| --- | --- |
| Documentation/help text | Local links/anchors, published asset names, source consistency, `npm run public:check`; integration tests for CLI/MCP help changes |
| Detection or packaging | Applicable regressions, a minimal runnable fixture and the relevant packaging/launch path |
| CLI, MCP or harness adapters | `npm run test:plugin`; preserve unrelated config/comments and exercise the emitted command |
| Interface | Relevant design/usability/motion checks, including keyboard and narrow layouts |
| Native launcher/runtime | Build native helpers and exercise actual packaged apps on the affected target |
| Public binary release | The deliberate five-target native qualification and matching source verification in [Releasing](docs/RELEASING.md) |

Routine edits do not require dispatching GitHub release workflows. Never imply new native qualification or a rebuilt binary from a documentation-only commit.

## Preserve the user's work

Keep source detection read-only. Packaging can run dependency/build scripts in a temporary snapshot; do not describe it as zero code execution. Commands use executable/argument arrays rather than shell-built strings. Preserve source folders and unrelated settings. Keep credentials, private paths and raw private project data out of logs, fixtures, manifests and issues.

Tests should stop only the processes they created and clean their own temporary copies. A startup test is not full gameplay or product acceptance. Add a meaningful runnable fixture for a new adapter; recognizing a manifest is not enough.

## Repository and release hygiene

Keep generated user apps and large converter/plugin binaries out of Git; use GitHub Releases for public distribution. Do not publish private project exports. Changes to public source must preserve the source inventory's size/hash contract in `PUBLIC_SOURCE_MANIFEST.json`; it excludes itself and uses committed Git blob bytes. Treat it as an inventory, not a publisher signature.

Report general problems through the [bug form](https://github.com/moonshineaitech/make-app/issues/new?template=bug.yml), propose improvements with the [feature form](https://github.com/moonshineaitech/make-app/issues/new?template=feature.yml), and use the [security policy](SECURITY.md) for vulnerabilities. Contributions are under the repository's [MIT license](LICENSE); retain applicable third-party notices.
