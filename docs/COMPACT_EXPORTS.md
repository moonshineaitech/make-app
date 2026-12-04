# Smaller standalone exports

Unsloppable.io 0.30 separates the creator from the app receiver. Pick a project and use **Create app** as usual. The matching receiver is selected automatically; no new setting, configuration file or recipient installation is needed.

The **creator** keeps every project control, all twenty Aero designs plus Classic, examples, build tools and export management. The **receiver** contains the desktop runtime, app opening/progress, console and terminal controls, recipient settings and recovery. Creator views, scene photography and example projects are excluded from the receiver. Your app's own interface, project snapshot, dependencies and supported runtime still travel in the exported file.

Eligible Windows native/compiled apps continue using the much smaller native runner. They do not gain an Electron dependency. Existing exported files are unchanged; rebuild an app to use the new receiver. App identity and recipient data follow the same rules as before. [Identity and saves](APP_DATA.md) · [Recipient settings](RECIPIENT_SETTINGS.md).

## Size and compatibility

The reduction applies to the packaging runtime. It does not shrink your project's code, assets, dependencies, Node/Python runtime or native engine output. A large project can therefore have a much smaller percentage saving than a small browser app. The creator download includes both runtimes and is larger once; each exported desktop-runtime app omits the creator content. This tradeoff benefits people who create and distribute multiple apps.

Desktop outputs still need the matching OS/CPU, operating-system libraries and any app-specific services. The browser runtime is bundled rather than downloaded on the receiving computer. Phone web exports remain a separate format. All platform build paths exist in source; current-version native Mac/Linux qualification remains separate from Windows testing.

## Building and repair

Use `npm run build:windows`, `npm run build:mac` or `npm run build:linux` on the matching OS and CPU. `scripts/build-desktop.cjs` builds the receiver first, writes a version/platform/CPU/size/SHA-256 manifest, then packages that receiver inside the full creator. Repeat builds replace recognized output through a staged directory swap. Unknown output folders are preserved. Production Windows builds require signing for both packages.

The converter checks the receiver before using it. Missing or damaged packaged receiver files produce repair guidance and preserve source and earlier exports. Re-download the complete converter and create again. Development without a built receiver can fall back to the full runtime; an explicit `APPDOCK_EXECUTABLE_TEMPLATE` remains available for qualified custom templates and controlled comparisons.

`runtimeVariant` in the export result and embedded descriptor identifies `receiver`, `native` or `full`. The existing `runnerKind` stays `electron` or `native` for API compatibility. Manifest hashing detects mismatched or corrupted build content; publisher signing and operating-system trust are separate controls.

Project archives also use [balanced compression](EXPORT_COMPRESSION.md) by default from 0.31. This retains the archive format and filtered project contents; it is separate from omitting creator artwork from the receiver.
