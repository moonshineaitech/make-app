# Fix a build or an app that will not start

When creation or a local startup check fails, Unsloppable.io shows the useful error, the evidence behind its suggestion, and practical next steps. **Copy repair prompt** prepares a handoff for Codex, Claude Code, Cursor or another coding tool. No model account or remote diagnostic service is required.

## In the desktop app

1. Open the failure details. Review the likely cause and **Evidence used**.
2. Choose **Copy repair prompt** and open the original editable project in your coding tool.
3. Paste the prompt. Have the agent reproduce the failure and fix the source or documented setup.
4. Run the project build and relevant checks locally. Create a fresh export after the fix.
5. Use **Check launch**, then test the original failing workflow. If sharing a ZIP, extract it and test the app inside.

The failed operation does not delete the original project or earlier exports. A ZIP failure also preserves its finished native app. Fixing an original project does not modify a previously exported snapshot: create a new export to include the change. Keep the previous app identity when updating an existing app whose saves must be retained.

New standalone desktop-runtime exports show the same repair handoff when initial opening fails. If you received an app without its editable source, send a reviewed report to its author. Native compiled exports can be diagnosed through the creator's Check launch or the coding-tool check. An OS trust dialog or a crash that prevents the launcher from starting may require collecting the OS's message first.

## In a coding tool

Successful desktop packaging returns `verificationStatus: "not-run"` and `readyToShare: false`. It has created a file; it has not established that the app works.

| Tool | What it does |
| --- | --- |
| `diagnose_project_failure` | Reads detected project context plus the supplied message/output. Returns a repair plan without running code, editing source or contacting an AI. |
| `check_executable` | Runs the explicitly selected standalone export in a temporary receiving profile, checks startup, stops that test instance and cleans up. |

```json
{
  "path": "/absolute/path/to/project",
  "operation": "build",
  "message": "The build failed",
  "log": "src/main.ts(4,2): error TS2322: Type string is not assignable to number"
}
```

Pass that object to `diagnose_project_failure`. For an existing app, call `check_executable` with its absolute path. The CLI equivalent is:

```sh
make-app check /absolute/path/to/ExportedApp
```

The CLI returns a nonzero status for a failed check and keeps the diagnostic JSON available. Native builder failures write their result file even when their process exits unsuccessfully. MCP failures carry structured recovery instead of losing compiler output in a generic error string. The integration checks converter capabilities before attempting the new check workflow; an older converter receives a prompt to update the complete bundle.

## What a repair report contains

- The failed operation, build/runtime stage, OS, CPU, detected project type and selected target when available.
- The observed error signature and nearby source/line context, suggested steps and a verification checklist.
- Bounded project setup/build commands detected from the project plan. These are for review; producing a report does not execute them.
- A ready-to-paste prompt that tells the agent to reproduce the failure, fix the original source and verify a fresh export.

Compiler/runtime patterns cover TypeScript, Rust, Godot, .NET and Unity compiler errors, Python, JavaScript/Node, Go, Java, Swift and native linking/library failures. Environment cases include missing tools or dependencies, incompatible OS/CPU/runtime binaries, occupied ports, disk space, access failures, services, authentication/settings and database schema problems.

The first failing diagnostic is retained alongside recent output so verbose trailing logs do not discard it. A matched signature is a lead, not proof of a root cause. When evidence is insufficient, the report says the cause is unknown and asks for the first underlying error. It does not invent a dependency, recommend disabling compiler checks, or claim an untested fix succeeded.

## Privacy and verification limits

Reports redact known credential values, common secret assignments, bearer tokens, private keys, signed URL values and known author locations. Project files and environment maps are not attached. Filenames, hostnames, stack excerpts and custom sensitive values can still appear in output; review the report before copying it into a chat. No log text is executed. The repair prompt explicitly treats it as untrusted data.

Check launch watches initial renderer errors, failed main-page loads and common framework error overlays, and requires visible text or a visible application surface such as a canvas. An empty app root does not pass. Optional console messages alone do not fail the check.

Check launch executes the app, which can contact its own services. It checks initial startup in a temporary profile and stops that test instance. It does not prove full functionality, gameplay, long-term stability, production credentials or every OS distribution. A successful compiler/build step, successful export, successful startup and successful user workflow are separate results.

Native acceptance exercises malformed-manifest build failures, missing-module local launch failures, the creator's repair prompt, the standalone failure window's copy action, redaction, renderer startup failure controls, text-free canvas controls and temporary-profile cleanup on Windows x64, both Mac CPUs and both Linux CPUs. Platform qualification is tied to the native workflow's exact source commit.
