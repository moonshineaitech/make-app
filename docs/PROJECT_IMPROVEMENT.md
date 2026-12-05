# Improve the project before making its app

The 0.33 coding-tool workflow helps Codex or another connected coding agent improve the existing application itself: its design, important workflows and useful capabilities. The agent edits the application's source; packaging alone does not add those improvements.

Ask your connected coding tool:

> Improve this project's design, functionality and useful capabilities while preserving its current content and saved data. Run it and verify the changes, then create its standalone app.

You can be more specific: “Make the note-taking workflow easier, support several searchable notes, and preserve my existing note.” Existing project instructions and the scope of your request still apply.

## What happens

1. `begin_project_improvement` reads bounded source context and creates a local source-hash checkpoint. It returns relevant entry/interface/style/test files and available package-script names. It does not run code, clone a project, edit files or call a second AI.
2. Your current coding agent reads the actual project, runs its important workflows where available, and implements changes suited to its purpose. A new theme, generic extra menu, audit score or plan is not a substitute for source improvements.
3. `check_project_improvement` compares application-source hashes and records the agent's actual checks. Interface design changes require visual evidence; the workflow also requires a passing behavior/interaction check, the requested dimensions, a complete bounded scan and no reported failing checks. Documentation, tests or package metadata alone are insufficient.
4. If you also asked for an app file, `make_executable` receives `improvementCheckpoint` and checks that it is packaging the same project and source that were checked. A later source edit invalidates readiness. The native builder independently retains its existing source-copy checks.

The evidence descriptions are **reported by the coding agent**, not independently certified by the checkpoint tool. Hashes establish which source changed; they do not prove an application is better. The agent must exercise the real old/new workflows and clearly state unavailable or incomplete checks.

## Getting the workflow

Use the 0.33 source integration or complete 0.33 coding-tool bundle, install/connect it with the existing installer, and open a new coding-tool session. The plugin now exposes six tools and an `improve-project` prompt. The reusable `improve-project` skill is included beside `run-project`. Other MCP-capable agents can follow the same contract. This does not claim a new official OpenAI directory listing.

`make-app improvement-context /absolute/project --goal "Improve its core workflow"` is a read-only CLI context command. It does not itself implement changes. Source checkpoints live in the MCP server session for up to two hours; restarting the server loses the baseline. A packaging-only request continues to use the existing route without forcing an improvement cycle.

## Scope and limits

Inspection covers bounded editable text source. Private/hidden files, dependency folders and generated output folders are excluded; binary assets are listed as context, not fully hashed. Partial scans are reported and do not enable the guarded export route. Unusual layouts may need a narrower application root. Required keys and external services remain project-specific. The agent must preserve user artwork and data even though the tool is not a complete filesystem backup.

This workflow needs a connected coding agent and editable source. It cannot improve an arbitrary compiled program's internals, and it does not run a hidden paid AI service. Source editing, execution, credentials, installation and publishing remain governed by the user's task and environment permissions. The standalone converter's ordinary Create app action continues to package its input; it does not secretly rewrite it.

## Demonstration

Glass Notes' source was upgraded from a single textarea to a coherent notebook with searchable titled notes, readable list/editor layout, text/Markdown import and undoable deletion. Existing `glass-notes-v1` text migrates into the new library without overwriting the original value. Its existing text export remains available. Desktop/narrow layouts, migration, create/rename/search/import, reload persistence, exact text download and delete/undo were exercised in a private renderer profile. The live MCP session compared all three changed application files, recorded those checks and packaged that verified source through the existing qualified Windows 0.32.1 builder.

This demonstrates an actual improvement to a shipped project. It does not certify that the workflow improves every language, app or game. No new 0.33 converter EXE or Mac/Linux binary qualification is implied by the integration update.
