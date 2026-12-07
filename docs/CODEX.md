# Unsloppable.io for Codex

The independent local plugin turns a selected project into a desktop app or exports an existing static web build. It does not require an OpenAI API key or a Unsloppable.io account. It is not an approved OpenAI Plugin Directory listing.

## Download the complete bundle

The **0.33 source integration** adds `$improve-project`: ask Codex to improve the existing application's design, main workflows and useful capabilities, verify the changes, then optionally make its standalone app. It edits the actual project source through your coding agent. [Workflow, checks and limits](PROJECT_IMPROVEMENT.md). The versioned downloads below are older packaging bundles and do not include this workflow; use the complete 0.33 Windows coding-tools delivery or build the current source integration. The 0.33 Windows delivery bundles the qualified 0.32.1 converter.

| Computer | 0.23 coding-tool bundle |
| --- | --- |
| Windows x64 | [Download ZIP](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-Codex-Plugin-Windows-x64.zip) |
| Mac Apple Silicon | [Download ARM64 archive](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-Codex-Plugin-macOS-arm64.tar.gz) |
| Intel Mac | [Download x64 archive](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-Codex-Plugin-macOS-x64.tar.gz) |
| Linux x64 | [Download x64 archive](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-Codex-Plugin-Linux-x64.tar.gz) |
| Linux ARM64 | [Download ARM64 archive](https://github.com/moonshineaitech/make-app/releases/download/v0.23.0/Make-App-Codex-Plugin-Linux-arm64.tar.gz) |

The archives contain Node, Unsloppable.io and the local integration. Choose the computer where your project will be built. [First-use guide](GETTING_STARTED.md).

## Install

1. Choose the complete **Codex Plugin** archive above for your OS and architecture. Use the published release assets, not GitHub’s source ZIP.
2. Extract the entire archive to a folder you will keep.
3. Run its installer:

| OS | Installer |
| --- | --- |
| Windows | Double-click `Install Codex Plugin.cmd` |
| macOS | Open `Install Codex Plugin.command` |
| Linux | Run `sh "Install Codex Plugin.sh"` from the extracted directory |

Codex must already be installed. Node and the converter are included. The installer validates the bundle's integrity inventory, finds Codex, registers the local marketplace and installs `make-app@make-app`. It uses supported plugin CLI commands without editing configuration files manually or changing your execution policy. When installed, open a new chat.

The plugin includes a `run-project` skill. Ask naturally or explicitly invoke `$run-project`; only the project root is needed for creation. Unsloppable.io chooses a fresh name in the sibling **Make App Outputs** directory. An explicit output path remains available when you want it.

> Make a desktop app for this project.

> Export this project's static web build as an installable web app.

## Tools

| Tool | Purpose |
| --- | --- |
| `begin_project_improvement` | Read project context and retain a bounded source baseline for the current server session; the coding agent implements changes |
| `check_project_improvement` | Compare changed source and record actual agent-reported checks before optional guarded packaging |
| `inspect_project` | Read detected language, targets and setup requirements without running project code or returning environment values |
| `list_projects` | Discover saved local Codex projects; arbitrary folders are supported too |
| `make_executable` | Create a desktop app by default; set `format: "web"` to export a static build |
| `open_project` | Open the desktop converter with the chosen project selected |

Desktop output must match the current host: `.exe` on Windows, `.app` on macOS, `.run` on Linux. Output is optional; explicit output paths must be absolute and new. Packaging may execute dependency/build scripts in a temporary source snapshot with your account permissions. It does not open the finished application. The result includes its project, dependencies and runtime or compiled artifact; the original project folder is not required. Secrets and external services are not automatically included.

The result also includes `downloadFile`: the EXE on Windows, a complete app ZIP on Mac, or the executable on Linux. The skill links this user’s generated file so they can move it or upload it manually to Gumroad or their own website. Projects and generated apps remain local and private; creating an app does not publish it.

For a project-only connection, use **Connect Coding Tool** and select Codex instead of the global plugin installer. This registers MCP for that trusted project without changing your global profile; the global plugin also supplies its skill. Choose one route to avoid duplicate tool entries. The server offers a `make-app` prompt in clients that expose MCP prompts. See [other harnesses and CLI use](HARNESSES.md).

## Update or remove

Run the matching **Uninstall Codex Plugin** script before replacing/deleting the extracted archive. Then extract the newer version into a stable folder and run its installer. Uninstall removes only `make-app@make-app`, retaining unrelated plugins and project files. The local marketplace registration may remain.

Use the complete platform bundle. A source checkout is for development and lacks bundled dependencies/runtime until built. If discovery fails, ensure `codex` is installed and accessible; advanced users can set `CODEX_EXECUTABLE`. Normal installs need no override or global Node.

## Publishing status

Local marketplace installation and public OpenAI Directory distribution are separate. The source includes portable and compatibility manifests, an icon, privacy/security documentation and [submission preparation](OPENAI_SUBMISSION.md). A public Directory listing still requires the applicable publisher and local-execution review. See [OpenAI plugin packaging](https://developers.openai.com/plugins/build/plugins).


## Build and local-launch recovery

`diagnose_project_failure({path, message, log?, operation?, target?})` reads project metadata and supplied output, without running commands or calling an AI. It returns a redacted report, observed signature, confidence, suggested steps, detected commands for review and an agent repair prompt. Unknown causes remain unknown.

`check_executable({path})` runs the explicitly selected standalone export in a temporary receiving profile. It checks initial startup, stops that test instance and cleans up. The app may contact its services. The same operation is available as `make-app check /absolute/path/to/App`. Failed checks return recovery; successful packaging alone reports `verificationStatus: "not-run"` and `readyToShare: false`. Startup success does not establish full functionality. See [failure recovery](FAILURE_RECOVERY.md).
