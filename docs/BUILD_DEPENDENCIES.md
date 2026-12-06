# Desktop packaging dependencies

Use Node 24 and `npm run setup` from the source checkout. The checked-in npm configuration omits peer-only target toolchains: current releases build a portable Windows EXE, macOS ZIP and Linux AppImage. Squirrel.Windows and DMG installers are not current release targets. Their peer-only dependencies are not required to build these files; enabling another target needs a separate dependency and security review.

The build uses `@electron/asar` 4.3.4 with `glob` 14.0.6. These are compatible with the project's Node minimum and the archive APIs used by electron-builder. The glob version includes the absolute-ignore/braced-root fix tracked by [GHSA-c6wh-w8c3-cv3g](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g). The old callback glob dependency used by unused Squirrel/temp tooling must not be substituted with the modern API while leaving those callers enabled.

`npm audit --audit-level=moderate` remains a required native-build gate. Omitting unused peers does not omit the project's actual archive/build dependencies from that gate. Native creation and launch acceptance must also pass on each OS and processor; dependency metadata alone does not qualify a download.
