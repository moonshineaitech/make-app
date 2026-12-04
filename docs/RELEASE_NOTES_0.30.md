# Unsloppable.io 0.30 — a dedicated app receiver

- Desktop-runtime exports automatically use a dedicated receiver with app opening, console/terminal controls, recipient settings and recovery. Creator views, artwork and examples stay out of that receiver.
- The full creator retains all twenty Aero designs plus Classic and the existing one-click create, rebuild, download and open flows. Compatible native apps retain the small native runner.
- Export results and descriptors report `runtimeVariant`; prior `runnerKind`, identity, save and launch formats stay compatible. Existing exported files need rebuilding to receive the change.
- Matching-host builds produce and validate the receiver before the creator. Repeat builds preserve unknown folders; production Windows signing is required for both packages.

The creator download now carries a receiver as well as its own runtime. Project data, dependencies and toolchains are not reduced by this change. [Details and build instructions](COMPACT_EXPORTS.md).

The [local Windows preview](../qa/local-validation-0.30.json) passed creation, rebuild, download, opening and saved-data retention, with 418 packaged source/template/assets matched. The source suite passed 207 tests with one POSIX skip, and all 20 integration tests passed. [Identical Notes payloads](../qa/compact-exports-0.30.json) measured 140.4 MB with the previous runtime and 114.6 MB with the receiver (18.4% smaller). [Two real projects](../qa/real-projects-0.30.json) passed scoped startup/storage checks; the TypeScript app also retained data when an existing profile moved from the old full runtime to the new receiver. Mac/Linux qualification, publisher signing, full real-app workflows/gameplay and public release publication remain separate gates. The prepared Gumroad product remains the independently versioned 0.29.2 draft.
