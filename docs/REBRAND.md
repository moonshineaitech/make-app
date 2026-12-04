# Make App → Unsloppable.io

Version 0.26 changes the visible product name and adds a transparent glass U identity, native Windows ICO, macOS ICNS and Linux/web PNG assets. The existing Aero artwork and all twenty designs plus Classic are retained; live brand overlays replace the old emblems in the interface.

## Compatibility

The following are intentionally stable: package name `appdock`, application ID `ai.goldrock.makeapp`, Windows user model ID, existing profile and identity directories, app UUIDs, backup extensions and magic bytes, generated-app descriptors, IPC/event names, `APPDOCK_*` variables, repository URL, `make-app` plugin/marketplace IDs and the `run-project` skill name. Saved projects, app data and integration connections should remain discoverable. A visible rename must not create new recipient save identities.

The internal executable name remains `Make App` so existing macOS bundle launch/copy code remains compatible. New outer bundles use `Unsloppable.io.app`; new distribution filenames use `Unsloppable-…`. Website download discovery accepts both old and new asset names. Existing versioned releases and evidence retain their historical names and hashes.

## Assets and release scope

- `src/brand/unsloppable-master.png`: unchanged transparent image-generated master.
- `src/brand/unsloppable.icns`: 16–1024 px macOS icon family.
- `src/icon.ico`: seven Windows resolutions, 16–256 px.
- `src/icon.png`, `src/pwa-icons/`, `src/ui/assets/brand.png`: desktop, web and interface raster sizes.
- `integrations/codex/assets/icon.png`: coding-tool icon.
- `marketing/unsloppable/`: new campaign and Gumroad drafts.

The icon assets are available for every target. They do not constitute a native Mac/Linux binary qualification. The 0.26 Windows preview is built and checked locally; new Mac/Linux release checks remain separate. No routine GitHub Actions run or public release publication is required for this source update. The existing website at the product-name domain is not replaced or deployed by this rebrand.
