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
