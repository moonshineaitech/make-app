# Unsloppable.io 0.30.1 — consistent receiver integrity

Receiver bundle integrity now hashes raw archive files in Electron, matching Node's build-time manifest. Electron's normal filesystem can enter `app.asar` as a virtual directory; a Mac-style receiver bundle could otherwise be rejected even when unchanged. The correction preserves version/CPU/platform/size/SHA-256 checks.

A valid ASAR fixture reproduced different Node/Electron digests before the fix and identical digests afterward. Native desktop acceptance now checks this cross-runtime contract before creating any app. This fixture is not itself native Mac qualification; the platform's full build, create/download/open, cold-runtime and simultaneous-launch checks remain required.

The [0.30 dedicated receiver](COMPACT_EXPORTS.md), native small runner, app identity, recipient settings and all creator designs are retained. Previously qualified Windows 0.30 local files and their exact evidence remain unchanged. Publisher signing, physical-device acceptance, complete real-app workflows and manual accessibility remain separate release gates.
