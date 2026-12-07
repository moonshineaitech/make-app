# Share a finished app as a ZIP

1. Choose your project in Unsloppable.io.
2. Open **Export**, then turn on **Create a ZIP for sharing**.
3. Click **Create app**. The runnable app and a sibling ZIP are saved locally.
4. Use **Download app ZIP** to save a copy to Downloads. Upload that ZIP to your own store or download host.

Recipients extract the ZIP, then open the app inside. The ZIP itself is an archive, not an executable. No original project folder or Unsloppable.io installation is required for a supported standalone app. External services, accounts and system libraries still have their existing requirements.

The setting starts off and remembers your choice. It affects the next export. Recent apps retain each export's choice independently. Turning the option off keeps the ordinary native app workflow. Web exports continue to produce a folder for HTTPS hosting; this ZIP option currently applies to desktop apps.

| Build computer | Runnable app | ZIP contents |
| --- | --- | --- |
| Windows x64 | `.exe` | Complete EXE |
| macOS Apple silicon or Intel | `.app` | Complete app bundle, including internal links and metadata |
| Linux x64 or ARM64 | `.run` | Complete executable with its execute permission |

Mac **Download app** always creates a ZIP because a `.app` is a directory bundle. The toggle additionally saves that ZIP beside the app during creation. It never creates a ZIP inside another ZIP. Unsigned apps can trigger the receiving OS's normal trust checks; ZIP packaging does not sign or notarize an app.

Desktop outputs are built on the matching OS and CPU. The target selector explains unavailable combinations; it does not claim universal cross-compilation. Native Windows, two Mac and two Linux runners exercise their own builds. Browser exports reach other devices through an HTTPS host, subject to browser and project requirements.

## Coding tools

```sh
make-app make /absolute/path/to/project --zip
```

The MCP `make_executable` tool accepts `zip: true`. Results keep `executable` pointing at the native app and expose `archive.file`, `downloadFile`, `zipRequested` and `zipCreated` for the sharing archive. A ZIP-capable builder is required; an older builder is not silently treated as having applied the option.

## Reliability and size

ZIP creation streams files, uses ZIP64 when necessary and stores already compressed app payloads without a second compression pass. Expect roughly the original app size plus a small ZIP header overhead. The existing app compression setting controls the payload size. Allow room for both app and ZIP, plus temporary staging during creation.

The native app remains the launch and update-identity target. Existing files are preserved with a fresh numbered name. Cancellation or archiving failure removes owned partial ZIPs and preserves the finished app; the interface reports what succeeded. Retry **Download app ZIP**, or turn the toggle off for your next export. Downloads verify cached output hashes before reuse and separate native and ZIP cache entries.

## GitHub verification

- **Build and exercise desktop apps** builds and tests Windows x64, macOS ARM64/x64 and Linux ARM64/x64. Its acceptance check creates ZIPs through the UI and CLI, extracts with each OS's archiver, and launches the extracted app after removing the source/native original.
- **Verify source and plugin** checks the source, complete shared interface and coding integration. It runs on Windows; the native matrix independently runs the unit and integration gates on every supported native target.
- **Create verified draft release** runs on Linux as an aggregation job. It consumes a successful native run from the exact source commit and validates all five platform assets. It does not cross-compile those apps or make the release public.

Historical red runs stay in the Actions history. Match the run's source commit and target set when checking a download. A green packaging check does not establish signing, physical-device qualification or every private project's complete functionality.
