# Unsloppable.io 0.29.1

Hardens recipient settings: failure messages and nested fault details are redacted before controller logging and profile persistence; process-status messages are also scrubbed. Only currently declared setting names are injected into the runtime. Bundled runtime paths are excluded from the editable form and export settings metadata.

The 0.29 feature and healthy real-project acceptance are recorded separately. This patch is verified with scoped privacy regressions and packaged receiver tests, including an intentional launch failure. No native Mac/Linux or signing claim is implied.
