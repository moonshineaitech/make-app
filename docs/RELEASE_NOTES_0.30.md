# Unsloppable.io 0.30 — a dedicated app receiver

- Desktop-runtime exports automatically use a dedicated receiver with app opening, console/terminal controls, recipient settings and recovery. Creator views, artwork and examples stay out of that receiver.
- The full creator retains all twenty Aero designs plus Classic and the existing one-click create, rebuild, download and open flows. Compatible native apps retain the small native runner.
- Export results and descriptors report `runtimeVariant`; prior `runnerKind`, identity, save and launch formats stay compatible. Existing exported files need rebuilding to receive the change.
- Matching-host builds produce and validate the receiver before the creator. Repeat builds preserve unknown folders; production Windows signing is required for both packages.

The creator download now carries a receiver as well as its own runtime. Project data, dependencies and toolchains are not reduced by this change. [Details and build instructions](COMPACT_EXPORTS.md).

This is development source until the relevant native qualification is complete. Current Windows evidence, Mac/Linux qualification, publisher signing and public release publication must be assessed separately. The prepared Gumroad product remains the independently versioned 0.29.2 draft.
