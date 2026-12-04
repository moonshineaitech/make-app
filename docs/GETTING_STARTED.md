# Get started with Unsloppable.io

[Download for your computer](../README.md#download-make-app) · [Technical specifications](TECHNICAL_SPECIFICATIONS.md) · [All documentation](README.md)

## 1. Open the right download

Choose the converter for the computer doing the packaging. The optional coding-tool archive is for Codex, MCP and CLI use; it contains Node and the converter together. GitHub's source ZIP is for development.

| Computer | Open Unsloppable.io |
| --- | --- |
| Windows Intel/AMD x64 | Download and open `Make-App-Windows-x64.exe`. No Unsloppable.io installer is required. |
| Apple Silicon Mac | Extract `Make-App-macOS-arm64.zip`, then open `Unsloppable.io.app`. Keep its complete bundle. |
| Intel Mac | Extract `Make-App-macOS-x64.zip`, then open `Unsloppable.io.app`. |
| Linux x64 or ARM64 | Download the matching AppImage, allow it to execute as a program, then open it in a desktop session. |

These are unsigned previews; macOS distribution is not Apple notarized. Follow your OS's normal approval flow only for a download you have verified and trust. On a managed computer, administrator policy may prevent opening it. Unsloppable.io does not need you to disable OS protection globally.

To allow the Linux converter to execute, run the command matching the file you downloaded, then open that file:

```sh
chmod +x Make-App-Linux-x64.AppImage
# For ARM64, use Make-App-Linux-arm64.AppImage instead.
```

The published Linux converter can also be invoked with `APPIMAGE_EXTRACT_AND_RUN=1` when the normal AppImage mount path is unavailable. Its desktop/runtime libraries are still required. [Platform limits](CROSS_PLATFORM.md).

<a id="try-a-starter-first"></a>

## Try a starter first

In the **0.24 source/local preview**, click **Examples** in the shared toolbar, then **Start with Notes**. Unsloppable.io creates and selects an editable copy in **Documents → Make App Starter Projects**. Click **Create app**, then **Open app**. Selecting that example again reopens your existing copy and keeps your edits. CSV Summary and Orbital Garden are also available; the game source needs Godot 4 and matching templates. This workflow does not upload anything.

In the **0.25 source/local candidate**, open **Export** after choosing a project to see measured project files, available save/temp space and settings to review. A partial scan is labeled **at least**; it is not a prediction of the finished app's size. Values from settings files are not shown. Godot editor guidance appears here too. Creation checks known minimum storage needs before large preparation work; builds can require additional space for dependencies and outputs.

The published **0.23 downloads** use the manual starter walkthrough below. Version 0.24 passed native qualification and remains a verified draft; its new chooser is not yet in these public downloads:

New to packaging apps? Try Glass Notes before choosing your own project. It is a small notes app with text export; no Codex integration or Unsloppable.io configuration file is required.

1. Download and open Unsloppable.io for your computer using the app downloads above.
2. On the repository page, choose **Code → Download ZIP**, then extract it. This separate ZIP supplies the example source, not the converter.
3. In Unsloppable.io, choose the extracted `examples/creator-kit/glass-notes` folder. Keep this source folder somewhere stable if you plan to rebuild it.
4. Click **Create app** and wait for the completion screen. Click **Open app**, write a note, then close the notes window.
5. Click **Download app** to get your sharing file in Downloads. Open that file directly to use Notes again; you can close Unsloppable.io.

**Expected result:** a separate notes app that can open without Unsloppable.io or the original project folder. Saved notes stay in that computer's app storage; sharing the app file does not share your notes. Internet access may be needed while preparing the runtime.

**Which action should I use?** Create app makes the file; Open app runs it normally; Download app saves a sharing copy. Check launch is an optional temporary test that deliberately closes its own instance.

For the prepared Windows Creator Kit, extract the main kit ZIP and open `START-HERE.html`. Glass Notes is also supplied as a separate ready-to-run EXE. Its full Unsloppable.io source ZIP is optional developer material. [Kit guide](../marketing/QUICKSTART.md).

## 2. Choose your project

Use **Browse folder**, a saved Codex project, or **Projects → Choose file**. For a repository, choose the application folder containing its manifest. If it is a workspace with several apps, choose the runnable project and then its entry point.

For a browser game, choose its folder or a named HTML entry. For a completed native game, choose the executable with its neighbouring data. Use a dedicated folder: selecting one entry does not mean that only that file is bundled.

Unsloppable.io reads the setup first. Detection does not install dependencies or run the project. A library without an executable entry is not automatically an application. Most supported projects need no Unsloppable.io config file; unusual entry points or unsupported frameworks may need a different project folder or build.

## 3. Create the desktop app

Choose **Desktop app**, review the detected requirements and click **Create app**. The default is a fresh filename on your Desktop. **Export → Ask where to save** lets you choose another location.

Packaging can download runtimes/dependencies and execute setup/build scripts in a temporary snapshot. The original project is preserved. Keep the progress window open while work is running; **Cancel** stops the managed operation and cleans temporary output. Existing saved apps are preserved when creation fails or is cancelled.

For Godot 4 source, install the matching editor and export templates. Installed paths are detected; if detection misses yours, use **Export → Godot source projects** to choose them once. Windows headless source-export evidence is available; Mac source packaging is not qualified. A completed engine export is a separate input path.

## 4. Open, check and download

| Action | What happens |
| --- | --- |
| **Open app** | Starts the finished app normally. You can close Unsloppable.io. |
| **Check launch** | Starts its own temporary test instance, checks initial startup and stops that instance. It does not certify full functionality or gameplay. |
| **Download app** | Saves your finished EXE, complete Mac app ZIP or Linux executable in Downloads. It uploads nothing. |
| **Show saved app** | Reveals the original created output. The downloaded sharing copy is in Downloads. |

The first normal launch verifies and extracts a writable copy into local app storage. It can take longer than later launches. Runtime and project files travel with supported exports; external services, credentials, OS libraries and hardware remain project requirements.

You can also download an earlier export from **Views → Recent apps**. An unchanged saved download is reused. If a different file already has that name, Unsloppable.io preserves it and uses a fresh name. Cancellation removes the partial copy and retains the original app.

## 5. Share your own app

Use the file from **Download app**. Windows recipients get the EXE, Mac recipients extract the complete app ZIP, and Linux recipients get the executable `.run`. They need a compatible OS/processor, but do not need Unsloppable.io, the plugin or your original project folder.

Upload the finished file manually to Gumroad, your website or another host. Include the OS/CPU, your app's version, opening instructions and any external service/hardware requirements. Review the included code/assets and applicable licenses before distribution. Generated files include a project snapshot that recipients can extract; they are not source-code encryption.

Unsloppable.io does not upload your project, create a store listing, set a price or send your saved sessions with the app. Native signing, store packaging and your application's update mechanism remain separate tasks. [Distribution details](DISTRIBUTION.md).

## Keep saves when rebuilding

Rebuilding the same local project/target keeps its app identity. Stable browser storage and supported data directories can survive a rebuild. Close the running version before opening a replacement with the same identity.

Applications should write mutable data to their framework's save location or `MAKE_APP_DATA_DIR` / `APPDOCK_APP_DATA`. Arbitrary files inside the versioned extracted project are not automatically migrated. When moving the source root or changing authoring computers, use **Export → Keep saves when updating → Choose previous app**, then create the new version. The selected earlier export supplies its identity; recipient saves stay on their own computers. [Update instructions](APP_UPDATES.md). [Full data contract](APP_DATA.md).

For desktop-runtime exports, **Recent apps → App data** can open the profile, back it up or restore it. Close the app first. A backup may contain credentials and signed-in sessions, so keep it private. Restoration retains the previous profile. Small native game exports can use framework save locations outside this backup.

## Use a different design

Click the Unsloppable.io wordmark or press **Alt+T** to open the theme chooser. The twenty Original/Studio designs retain the same creation and download actions. Classic includes system, light and dark modes. Change spacing and motion under **Views → Preferences**; system reduced motion takes precedence.

**Alt+E** opens Export. **Alt+G** opens Views. **Ctrl/Cmd+K** opens project search. [Complete interface guide](INTERFACE.md).

## Troubleshooting

The 0.24 source/local preview classifies creation errors and offers a relevant next action. **Copy redacted report** copies a bounded support report with known environment secrets and local paths removed; review it before sharing because arbitrary application output can contain other sensitive information. Choosing Godot settings opens the existing Export controls; it does not install or execute the editor automatically.

| Problem | Next action |
| --- | --- |
| Create is not ready | Click it for guidance: choose a source, runnable entry, supported format or **Use this computer** target. It is disabled while an operation runs. |
| Several apps or executables appear | Select the actual application entry; keep its assets in the same dedicated project folder. |
| Creating fails | Expand build details. Check dependencies, SDK/templates, network access and disk space; use the specific error before retrying. |
| Game source is unsupported | Export the game in its engine, then select the completed build. Unity editor source and Mac Godot source packaging are not general automatic paths. |
| Finished app opens then closes | Distinguish normal **Open app** from the temporary **Check launch**. Check launch deliberately stops its own instance. For a normal launch failure, retain its error/log and report the project type. |
| A saved app was moved | Open the app from its new location. In Recent apps use **Find moved app** to reconnect its receipt; choose the same export. No source-folder restoration is needed for current standalone exports. |
| An old launcher needs the source folder | Regenerate it with the current converter; older source-linked launchers are not retroactively made standalone. |
| A shared app needs an account/API/database | Supply the app's external requirements. Unsloppable.io does not provide service accounts or bundle remote services. |
| An export exceeds the Windows size limit | Reduce generated archives/unneeded project content or choose a smaller runnable folder. The single-file limit is 2 GiB. |
| Web output is unavailable | Build the static frontend first, then choose the folder containing its built `index.html`. Host backend services separately. |
| A web export will not install offline | Serve it over HTTPS; first load and service-worker setup need connectivity. Native files and arbitrary backends do not become phone apps. |
| Coding-tool install fails | Extract the complete matching bundle, keep it in place, ensure Codex is installed for the global plugin route, and use the matching installer. [Codex help](CODEX.md). |
| Linux app cannot open | Check execute permission, desktop session and Electron/project system-library errors. An AppImage/`.run` is not a promise that every Linux distribution is qualified. |

When reporting a bug, include Unsloppable.io version, OS and CPU, project/framework type, the action used, expected behavior and redacted error details. Do not attach private source, data backups, tokens or personal filesystem paths. [Open a bug report](https://github.com/moonshineaitech/make-app/issues/new?template=bug.yml).

## Verify a GitHub download

Download the matching `SHA256SUMS-<platform>-<arch>.txt` from the same [0.23 release](https://github.com/moonshineaitech/make-app/releases/tag/v0.23.0). Compare the checksum for the exact filename you downloaded.

```powershell
Get-FileHash '.\Make-App-Windows-x64.exe' -Algorithm SHA256
```

```sh
# macOS, for the matching Mac archive:
shasum -a 256 Make-App-macOS-arm64.zip
# Linux, for the matching Linux file:
sha256sum Make-App-Linux-x64.AppImage
```

A matching hash confirms agreement with the published file; it is not publisher signing. [Exact release hashes and source revision](../qa/release-validation-0.23.json).
