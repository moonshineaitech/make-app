# Product quality gates

The objective is a dependable local converter. These gates are evidence requirements, not a numerical product score. The 0.22 work starts with identity and data, small native exports and Godot source packaging. Versioned qualification records distinguish current tests from earlier evidence.

| Dimension | Implemented behavior / acceptance requirement | Remaining gate |
| --- | --- | --- |
| First use | Choose project → Create → Open; automatic collision-safe Desktop output | Observe first-time users on clean computers |
| Project detection | Folder, entry file, workspace and target detection without mandatory configuration | Broader project corpus and unknown-project reporting |
| Language coverage | Bundled Node/Python and compiled language adapters; preserve dependencies and assets | Native acceptance for every claimed OS/SDK combination |
| Games | Named HTML, exported games and Godot 4 source export in a temporary copy | Unity source export and wider engine coverage |
| Portability | Embedded payload, relocation and source-deletion acceptance | Fresh-machine GPU/library acceptance |
| Actual functionality | Public notes/edit/export and game save/read examples, plus real-project startup checks | Full private-app workflows and game playtests |
| Platform coverage | Explicit Windows/macOS/Linux architecture choices, matching-host builds | Requalify this version natively on Mac/Linux; physical mobile web review |
| Identity and saves | Persistent local UUID, stable browser partition/origin, writable data contract | Deliberate source-folder/computer identity transfer UX |
| Updates and recovery | Rebuild retains identity; closed-app backup/restore retains previous profile | Arbitrary app schema migration and executable-version rollback |
| Export size | Eligible Windows native apps use a small Rust runner; editor histories/caches omitted | Smaller browser runtime and dependency-level pruning with compatibility proof |
| Performance | Streamed compression/extraction, cached preparation and visible progress | Cold/warm benchmarks on representative low-spec devices |
| Services and credentials | External requirements remain explicit; common secret files excluded | Per-project setup diagnostics and secret handling review for unusual formats |
| Failure recovery | Actionable Create guidance, cancellation, moved-export reconnect and bounded launch checks | Crash/power-loss and disk-pressure fault matrix |
| Security | Sandboxed renderers, scoped IPC, checked archives, safe paths and gesture/origin-gated file export | Independent review and maintained dependency response process |
| Publisher trust | Hashes, source provenance and third-party notices | Publisher signing, Apple notarization and OS trust acceptance |
| Accessibility | Shared controls, keyboard paths, readable menus, reduced motion and automated WCAG-tagged checks | Manual screen-reader/high-DPI/contrast acceptance |
| Visual consistency | Original ten plus ten additional Aero designs share the creator and utility controls | Human visual review across actual displays |
| Coding integrations | Local CLI/MCP/skill adapters and protocol tests | Manual client install/use review and vendor marketplace eligibility |
| Support | Reproducible errors, copy details, versioned docs and public issue reporting | Seller support policy and issue triage ownership |
| Release and sales | Local verified build, public source, original starter kit and ready-to-use marketing | Gumroad account connection/offer approval, clean-machine/signing gates before a stable commercial claim |

No local Windows run establishes signing, native Mac/Linux acceptance, complete gameplay, authenticated cloud behavior or universal project compatibility. External-account and manual acceptance gates must stay visible until independently verified.
