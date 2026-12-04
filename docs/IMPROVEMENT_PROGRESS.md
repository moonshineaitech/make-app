# Dependability work

## Current local Windows preview: 0.31.1

The [current qualification](../qa/export-reliability-0.31.1.json) covers bounded archive read-ahead, private export/download staging, exclusive output preservation and cancellation races. Native creation/rebuild/download/open, two private real projects and same-profile data retention passed. All 419 packaged source/assets matched. Unit tests: 221 passed and one platform skip; integrations: 22 passed. The unchanged 21-design interface retains its separately recorded 0.31 qualification. [Release behavior and measured performance scope](RELEASE_NOTES_0.31.1.md).

The [0.30.1 five-platform qualification](../qa/native-qualification-0.30.1.json) remains a separate frozen draft. The newer patch has no newly qualified Mac/Linux binaries. The earlier ledger below is retained as historical evidence; the open gates remain applicable.

This is an implementation and evidence ledger, not a claim of a perfect product. The objective is a dependable local project-to-app tool. Published 0.23 downloads retain their own qualification. The 0.24 source/interface checks and all five native targets passed at commit `488d4389ac772e0f39efb08feba86ff5bc236eae`; [all 26 draft assets were verified](../qa/release-validation-0.24.json). The release remains a draft.

## 0.24 changes

The later [0.25 local Windows candidate](../qa/local-validation-0.25.json) adds a shared read-only project review and early output/temp-space guards. Export presents measured file bytes, example setting names without values, free space and Godot guidance. CLI/MCP expose the same report. Source scans are explicitly bounded; measurements are not export-size predictions. An existing TypeScript/server project and Godot source were reviewed without changed source-file fingerprints; the real Godot source also exported and passed headless startup/shutdown with unchanged source. Packaged native review/creation and compact-dialog checks passed. The broader gates below remain open.

| Area | Change | Evidence / remaining work |
| --- | --- | --- |
| First use | Examples opens three included starters; choosing one creates an editable project in Documents / Make App Starter Projects and selects it. Reopening preserves edits and reuses its folder. | Native creator acceptance passed on the first 0.24 build; final candidate qualification is recorded separately. |
| Recovery | Classified build failures explain the cause and offer relevant actions, including Godot SDK settings, output options or a different project. | Regression coverage and native Godot corrective-action acceptance. |
| Private support reports | Copy redacted report removes known environment secrets and local source/home/temp paths. Reports include bounded output and a reminder to review before sharing. | Secret, credential, path-variant and request-bound tests. Redaction is not a guarantee that arbitrary application output is safe. |
| Packing | Bounded reads replace per-file streams for files up to 256 KiB; larger assets remain streamed. File-change checks and archive format are preserved. | Six alternating fixture runs produced byte-identical archives. A 4,000-small-module fixture on one Windows host had median 2,885 ms before and 2,558 ms after; about 11% less time. A real-project test ran concurrently. This is not a whole-app speed claim. |
| Compatibility | macOS Godot source is rejected during support inspection, before an expensive source export. Completed builds retain their supported path. | Host-specific unit coverage. Native Mac source packaging is still unqualified. |
| Continued opening | Optional native test observation can watch a web app remain usable before stopping that test's own instance. | Bounded real-project acceptance; full workflows, gameplay and authenticated services remain separate. |
| Build dependency security | Patched process spawning in both converter/plugin lockfiles, matching and archive dependencies; source setup prepares a guarded tar 8 adaptation before native compilation. | Both full lockfile audits: zero known advisories. Three added regression tests cover real builder extraction and streamed header/checksum handling. All five native targets and the source/interface run passed for the combined fix. |

The 0.24 source with the security update passed 153 regression tests with one platform-specific skip and all 20 integration tests. The preceding candidate separately passed native creator acceptance. Shared controls passed twenty themes; the new chooser passed 42 layouts across twenty Aero designs plus Classic, with no automated accessibility violations. Final binary hashes and qualification belong in the versioned validation record, not inferred from source tests.

An existing TypeScript web/server project was exported with the first candidate and its page/local storage worked in an isolated receiving profile with bundled Node and runtime downloads blocked. The source fingerprint remained unchanged. This does not validate molecular workflows, cloud authentication or every app feature.

## Gates still open

- Observe independent first-time users completing creation and sharing without assistance.
- Publisher signing, Apple notarization and OS trust acceptance.
- Native qualification of each new binary on its claimed target; one local Windows run does not certify other OSes.
- A wider real-project corpus with explicit framework/OS success rates and actionable prerequisite checks.
- Smaller desktop-runtime exports and broader low-spec performance measurements.
- Crash, disk-pressure and interrupted-operation recovery coverage.
- Manual screen-reader, high-DPI and physical-device acceptance.
- Independent security review and a maintained dependency-response process.
- A defined seller support policy and validated customer demand.

The [quality gates](QUALITY_GATES.md) remain the full checklist. A successful automated run does not close unrelated gates.
