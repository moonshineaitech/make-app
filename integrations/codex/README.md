# Unsloppable.io for Codex

Use the complete plugin archive for your OS and architecture from GitHub Releases. Extract it to a stable folder, run **Install Codex Plugin** (`.cmd` on Windows, `.command` on macOS, `.sh` on Linux), then open a new chat. Node and the converter are included; Codex must already be installed.

Ask **Make a desktop app for this project**, **Improve this project's design, functionality and useful capabilities, verify the changes, then make its app**, or **Export this static web build as an installable web app**. The eight tools are `diagnose_project_failure`, `check_executable`, `inspect_project`, `list_projects`, `make_executable`, `open_project`, `begin_project_improvement` and `check_project_improvement`. The improvement workflow uses the current coding agent to implement actual application-source changes and records a source checkpoint plus agent-reported evidence before guarded packaging. [How project improvement works](../../docs/PROJECT_IMPROVEMENT.md).

Packaging can run dependency/build scripts in a temporary snapshot. Desktop output includes the project and does not need its original folder; web output needs HTTPS hosting for installation on phones/browsers.

For a ZIP you can upload, ask **Make a standalone app and ZIP it for sharing**, use `make-app make /path/to/project --zip`, or pass `zip: true` to `make_executable`. The native app is kept and the sharing archive is returned as `downloadFile`. An older builder must be updated before it can apply this option.

Desktop results include `downloadFile`, a private local EXE, complete Mac app ZIP or Linux executable ready for the user to upload manually. Packaging does not publish a project or open the finished application automatically. See the [current installation guide](../../docs/CODEX.md), [technical contract](../../docs/TECHNICAL_SPECIFICATIONS.md#coding-tool-contract) and [troubleshooting](../../docs/GETTING_STARTED.md#troubleshooting).

Run the matching **Uninstall Codex Plugin** script before replacing or deleting the extracted folder. Only this plugin is removed. The installer uses supported Codex CLI commands instead of replacing configuration files or changing execution policy.

Independent MIT-licensed local integration; no Unsloppable.io account, API key or relay. Unsigned preview, with native acceptance tracked separately for each desktop OS. Not an approved OpenAI Plugin Directory listing. See the repository's installation guide, privacy and security policies.


When a build fails, the tool returns structured recovery with the observed evidence and a repair prompt. Use `diagnose_project_failure` for existing compiler/runtime output. Use `check_executable` (CLI: `make-app check /absolute/path/to/App`) to run an explicit export in a temporary receiving profile. This stops its test instance and can contact its own services. A failed check returns actionable recovery; a successful check confirms initial startup, not every feature. Older builders are checked for capability support before attempting this workflow. [Recovery contract](../../docs/FAILURE_RECOVERY.md).
