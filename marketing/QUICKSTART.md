# Make App Creator Kit: start here

Make App packages an existing supported project into a separate app file. It does not create a new app from a text prompt. This guide explains the optional prepared Windows kit; the converter and starter source are also [free on GitHub](../README.md#download-make-app).

## Which file should I download?

| File in the prepared kit | What to do |
| --- | --- |
| Make-App-Creator-Kit-Windows-x64.zip | Start here. Right-click → Extract All, then open START-HERE.html. Includes Make App, Orbital Garden, starters and guides. |
| Glass-Notes-Windows-x64.exe | Try a finished notes app. Open directly; no build needed. |
| Make-App-Source-0.23.0.zip | Optional developer source for editing Make App itself. Skip it for normal use. |

These names describe the local prepared kit. They are not published GitHub release assets, and no live Gumroad checkout is linked. The runnable examples are unsigned Windows x64 previews for Intel/AMD computers. [Other OS converter downloads](../README.md#download-make-app).

## Just try a finished app

Open the separate Glass Notes EXE and write a note. Use Export text when you want a text file. Or open Ready-to-run/Orbital Garden.exe inside the extracted kit: click the floating orbs; Space starts a new round. Neither finished example needs the packaging tool or original source folder to run. Each person keeps their own notes and scores.

## Create your first EXE

1. Extract the complete kit and open Make App.exe.
2. Select Starter projects/glass-notes and give the app a name.
3. Click **Create app**. Wait for the completion screen; the default finished file is saved on Desktop.
4. Click **Open app** and write a note. This is the normal-use action; Make App can be closed.
5. Click **Download app** for a sharing copy in Downloads. Move it or upload it yourself. Nothing is published automatically.

**Check launch** is an optional temporary startup check. It opens and stops its own test instance. Use **Open app** when you want to keep using the app.

If using the free GitHub download instead of the prepared kit, follow the [free starter walkthrough](../docs/GETTING_STARTED.md#try-a-starter-first).

## When you are ready for another project

Choose your own supported project folder, or edit one of the starters. The CSV Summary Python starter has sample data. Creating the Godot game from source requires a matching Godot 4 editor and export templates; the completed game EXE does not need those authoring tools.

Keep your source folder stable for rebuilds and close a running version before opening its replacement. Mutable data belongs in framework save locations or the documented app data directory. [Saves and backups](../docs/APP_DATA.md).

Projects may still need external APIs, credentials, OS libraries or hardware. Build desktop apps on the matching OS and CPU. Follow normal OS trust policy for unsigned files. [Compatibility and limits](../docs/TECHNICAL_SPECIFICATIONS.md) · [Troubleshooting](../docs/GETTING_STARTED.md#troubleshooting) · [Buyer FAQ](BUYER-FAQ.md).
