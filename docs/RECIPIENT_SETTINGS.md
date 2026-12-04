# Settings in an exported app

Starting with 0.29, supported desktop-runtime exports let recipients enter their own runtime environment settings inside the app. Rebuild an older exported app to add this screen; updating the converter cannot change an EXE already shared.

## For the person opening your app

If a declared required setting is missing, an App settings window opens before the project starts. Enter your own value and select **Save and open app**. Values are masked; Show reveals a field while you check it.

**Remember on this computer** stores values encrypted through the operating system's credential storage. Uncheck it to use entered values only until the app process exits. Session-only replacement also removes that field's previous remembered value, so an older credential is not silently reused next time.

Open the app's native menu → **App settings…** to edit connections later. Save your work before **Save and restart app**. An empty field keeps its available value; use Remove to clear a remembered or session value. Variables supplied by the computer's launch environment remain outside this control.

If saved settings cannot be read, the opening error offers **App settings**. Reset asks for confirmation, retains the old encrypted file in the private profile and lets you enter values again. It does not reset notes, browser storage or other app data. A profile copied to another OS account can need re-entry because its encryption keys are account-specific.

## For the project author

The form uses declared `plan.requiredEnv` names and names found in bounded example files: `.env.example`, `.env.sample`, `.env.template` and `.env.local.example`. Example entries are suggestions, not proof that a setting is necessary. The author does not need to create an Unsloppable.io configuration just to expose recognized example names.

Only names are added to export metadata. Example values are not copied into this metadata. Existing secret-file exclusion and source-review limits still apply: credentials embedded in code, custom assets or build output can remain in an export.

Settings become environment variables for supported runtime processes. They do not rewrite browser JavaScript, replace compile-time VITE/NEXT_PUBLIC values, acquire API accounts, provide a database or implement OAuth. Your app must read these variables itself. Static-only pages do not gain a runtime settings form.

Protected runtime controls such as PATH, NODE_OPTIONS, ELECTRON_* and APPDOCK_* cannot be edited through this form. Requests accept at most 50 declared names, 16 KB per value and 128 KB of submitted values. No values are returned to the renderer on reopening.

Native apps with declared recipient settings retain the desktop runtime that can present this form. Eligible native apps without those settings retain the smaller runner. This feature does not add settings UI to the small Rust runner.

## Storage and privacy

Values are kept in the recipient's own app profile, separate from the project snapshot and executable. Persistence uses Electron's asynchronous safeStorage API. Linux basic_text and unknown backends are refused for remembered settings; the session-only path remains available when there is no unreadable saved file. New Mac/Linux native acceptance remains a separate release gate.

Encrypted updates use a temporary private file and atomic replacement. A corrupt file is left intact until explicit reset; reset retains it beside the new settings. Private profile backups can contain encrypted credentials and signed-in sessions. They are not a mechanism for sharing account access.

Configured status and setting names can be displayed; stored values are not read back into form inputs. The native menu and the local settings document have scoped IPC. Project pages and unrelated windows cannot use that settings channel. Entered values are redacted from supported controller logs and support reports; this is not a guarantee against arbitrary app code displaying or transmitting its own credentials.

[Identity and data](APP_DATA.md) · [Build/source checks](SOURCE_REVIEW.md) · [Quality gates](QUALITY_GATES.md)

The native menu uses the macOS application-menu API and retains Edit/Window roles there; Windows and Linux use their window menu. Dock activation can reopen a closed standalone window. Platform dispatch is source-tested; new native Mac/Linux binaries are not qualified by Windows checks. [Electron menu API](https://www.electronjs.org/docs/latest/api/menu).

For an app that opens its own native game/tool window, reopen the exported file to show its controller, then choose App settings there. The controller is not shown during its ordinary native launch. On macOS, Dock activation can also bring back the controller.

Check launch uses a separate temporary profile. It reports missing declared settings without prompting or copying credentials from your normal profile. Use Open app to finish your own setup; a startup check is not an authentication test.
