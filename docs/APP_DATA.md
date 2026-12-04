# Identity, updates and local data

Unsloppable.io 0.22 assigns a persistent local identity to each project root and selected target. Rebuilding the project or changing the output name reuses that identity. No identity file is written into the source project. The identity registry is local to the authoring computer; moving the source project to another computer does not automatically transfer that registry.

From 0.32, **Export → Keep saves when updating → Choose previous app** explicitly adopts an earlier exported app after moving a project or changing authoring computers. It validates the selected app and applies its identity even when this project already has a different local binding. Previous outputs and profile files are preserved. Later ordinary rebuilds keep the adopted identity. [Step-by-step update workflow](APP_UPDATES.md).

The desktop creator can also adopt the identity of its latest available matching earlier export. Keep that older export available for the first rebuild. Different targets keep separate identities. Deleting the local identity registry, changing the project root without adopting an earlier export, or intentionally requesting a fresh identity, creates a separate app. Back up an export and its recipient data before distributing a substantial update.

Recipients keep their own application storage. Browser apps use the same Electron partition across rebuilds. User-initiated file downloads from that app’s own origin open a native Save dialog; background and foreign-origin downloads are refused. Local server apps also keep a persistent loopback origin, so a changing internal backend port does not silently select a different browser localStorage or IndexedDB origin. If another process occupies that saved address, Unsloppable.io reports the conflict rather than silently changing the storage origin.

Portable runtime commands receive MAKE_APP_DATA_DIR and APPDOCK_APP_DATA, pointing to the app's writable data folder. Files there stay separate from the versioned bundled project. The small native runner uses the same data-folder convention as the desktop runtime. Native frameworks can also keep their own documented save directories, such as Godot's user:// storage.

Arbitrary files written into a versioned extracted project folder are not automatically merged into the next project version. Applications should use their framework's user-data storage or MAKE_APP_DATA_DIR for mutable data. Automatic application schema migration remains the project’s responsibility; keeping an identity does not prove every third-party application can read an older data format.

Close a running app before opening a newly rebuilt version with the same identity. The current runtime retains its single-instance behavior. Copying the EXE shares its code and bundled assets; it does not automatically share the author's application data or account credentials.

## Private backups and restoration

For desktop-runtime exports, Recent apps → App data opens the managed profile, creates a .makeapp-data backup, or restores one. Close the app first; current runtimes hold a profile lease that prevents concurrent backups and restoration. The backup includes browser/profile data and MAKE_APP_DATA_DIR but omits extracted runtime bundles and regenerable caches. It can contain credentials and signed-in sessions: keep it private.

Restoration validates the backup identity and payload checksum, refuses redirected files, prepares the copy before replacing the profile, and retains the previous profile beside it. Cached code is extracted again on the next launch. The prior profile is a recovery copy, not an automatic application-version rollback. Schema compatibility still belongs to the project. Native games can keep their saves outside this profile; use their framework’s backup instructions. Older runtimes did not hold the new lease, so close all versions before backup.

On Windows, extracted desktop-runtime payloads use a shorter app-specific cache below LOCALAPPDATA/MakeApp/apps. A 128-bit filename prefix is only a cache key; reuse still requires the complete SHA-256 completion marker and verified extraction. This avoids native-tool spawn failures caused by long profile paths. Browser storage and MAKE_APP_DATA_DIR retain their stable profile location. This cache is regenerable and is not included in data backups.

## Recipient connection settings

Desktop-runtime exports from 0.29 can ask for missing declared values before opening and expose App settings in their native menu. Remembered values are encrypted in the private profile; session-only entries disappear when the process exits. Reset retains the previous credentials file and keeps saved work intact. [Setup, recovery and limits](RECIPIENT_SETTINGS.md).
