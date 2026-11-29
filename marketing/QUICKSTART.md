# Make App Creator Kit · quick start

## Start with Glass Notes

Keep the starter sources in a stable local folder. Open Make App for Windows x64, choose `glass-notes`, then click **Create app**. The exported EXE is saved to your Desktop. Click **Open app**, write a note and use **Export text** to save a text file through the native Save dialog.

Close the generated app before rebuilding. Choose the same source folder to retain its local app identity. Renaming or moving the exported EXE does not change that identity. Moving the source folder or using another authoring computer requires deliberate identity transfer; see the app-data guide.

The exported app carries the project files. Move it to another compatible Windows computer to share the app. Each person keeps their own notes and sign-in state; your private app data is not embedded in the EXE.

## Make the Python tool

Choose `csv-summary`. Make App prepares a supported Python runtime if required and bundles it. Open the generated app to see the sample CSV report. Change `sample.csv` in your source and rebuild to distribute another version. You can inspect and edit the complete `main.py` source.

## Make the Godot game

Install Godot 4 and its matching release export template. In **Export → Godot source projects**, select the editor and release template if they are not detected automatically. Choose `orbital-garden`, then create its app. Make App exports a temporary source copy and bundles the resulting game. Click or tap orbs; Space starts a new round. Godot saves the best score in its own `user://` directory.

## Check and share

Use **Export → Check launch** on a finished app. It starts a temporary receiving copy, checks initial opening and stops it. Also try the app's actual features before distributing it. A passing startup check does not prove complete functionality.

Use **Views → Recent apps → Find moved app** to reconnect an exported file after moving it. **App data** can open, back up or restore managed browser/profile data for desktop-runtime exports. Close the app first. Backups contain private data and may include signed-in sessions. Keep them private. Restoration retains the previous profile beside the restored one. Native games may use their framework's own save location instead.

## What you received

The converter is an unsigned Windows x64 preview. These starter sources and Make App are MIT licensed and also available free at https://github.com/moonshineaitech/make-app. Third-party runtimes keep their included notices. A paid purchase supports the convenience bundle; it does not grant exclusive ownership of the software.

Source, platform details and reproducible bug reports: https://github.com/moonshineaitech/make-app.
