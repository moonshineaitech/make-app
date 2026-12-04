# Keep saves when updating an app

Unsloppable.io 0.32 adds an explicit previous-app choice for moved projects and new authoring computers. It reads the earlier app's identity without opening or running that app. No project configuration is needed.

## Rebuild the same project

Edit your project, then create it again. The project and selected entry point retain their local app identity automatically. **Export → Rebuild latest** creates a fresh output while preserving the previous file. You do not need to choose a previous app for an ordinary rebuild on the same computer.

## A moved project or a new computer

1. Choose the project's current folder and its runnable entry point.
2. Open **Export → Keep saves when updating → Choose previous app**. Select an earlier standalone app you exported, such as `My Game.exe`, a complete Mac `.app`, or the Linux executable.
3. Check the displayed app name, return to creation and click **Create app**.
4. Close the running old version before opening the update. Confirm its saved work before sharing the new file.

The new export must use the selected app identity. A different local identity for this project is replaced by that explicit choice; its existing profile files are not deleted. Later ordinary rebuilds of this project use the adopted identity. **Clear selection** removes the explicit choice for the next creation; it does not undo a completed identity adoption or create a separate app.

Selecting a previous app does not modify that file. Normal creation saves a new filename on the Desktop. Explicit CLI overwrite requests and the native Save dialog retain their documented behavior.

## What stays private

Each recipient's managed browser storage and supported data folder remain on their own computer. An EXE supplies the app identity and code, not the author's notes, credentials or signed-in session. Copying your project to another computer does not carry your personal saved work automatically. Use the private [backup and restore controls](APP_DATA.md#private-backups-and-restoration) when moving your own managed data.

Apps that use their framework's own save paths still depend on that framework's settings. Changing a Godot project name or a custom save directory can change its save location independently of the Unsloppable.io identity. Data-format migration also remains the application's responsibility. Back up important data before a major update.

## Selection and errors

The previous file must contain supported standalone-export metadata with a valid UUID, matching project kind, adapter and selected target. Version 0.32.1 also distinguishes generic browser/static and Node projects when both have an empty adapter tag. New exports record the original project kind; older supported exports can supply their recorded kind. Older Make App branding is accepted when the format is supported. The converter EXE and ordinary third-party executables do not supply this metadata. Choosing an app verifies its bounded embedded settings, rather than its entire runtime payload or publisher signature.

An incompatible or damaged selection fails before expensive packaging. Changing the source/entry clears the renderer choice. Replacing the chosen previous app invalidates its selection; a change detected during packing also prevents publication of the new output. The creator does not silently fall back to a new identity when an explicit choice cannot be applied. A cancelled or invalid picker choice preserves any earlier valid selection, which remains displayed separately from the error.

The picker selection is scoped to this project and current creator session. It is not saved as a machine-specific path in your source project or shared app.

## Codex, other coding tools and CLI

The complete integration bundle offers the same feature to its supported MCP hosts:

```sh
make-app make ./moved-project --previous-app "/path/to/Previous App.exe"
```

For MCP `make_executable`, use `previousApp` alongside the project path:

```json
{"path":"/path/to/moved-project","previousApp":"/path/to/Previous App.exe"}
```

The native converter's direct `--make-executable` command accepts `--previous-app=/absolute/path/to/PreviousApp.exe`. The previous file can supply identity across authoring computers; desktop compilation still requires the matching OS and processor.

Results include `previousIdentityApplied: true` and the applied `appId`. If a manually configured older builder cannot confirm that exact identity, the integration reports an error and preserves any output it created for inspection. It does not report that file as a confirmed update. Use the matching complete bundle before distributing it.

[Identity and data contract](APP_DATA.md) · [Getting started](GETTING_STARTED.md).
