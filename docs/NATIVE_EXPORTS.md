# Native export size and lifetime

Version 0.27 chooses the small Windows x64 native runner **after** preparation. A recognized Rust, Go, C/C++ or other compiled desktop entry can become eligible once its compiler requirements and build tasks have been replaced by a bundled executable. Eligibility depends on the resulting launch plan, not just its language label.

Console tools, interactive terminals, service orchestration, settings prompts, custom run environments, resource limits, verification/stop hooks, linked payloads and bundled interpreter environments retain the desktop runtime. This preserves their output and launch behavior. Unsupported small-runner command substitutions fall back to that runtime instead of rejecting an otherwise supported export.

## Normal launch could close immediately

The earlier native runner retained its supervisor control pipe inside Rust's `Child`. Calling `Child::wait()` closes that pipe before waiting; the process supervisor correctly interprets pipe EOF as cancellation and terminates its child tree. This could close native GUI/game exports immediately, with supervisor status 125.

The corrected runner takes ownership of the pipe separately and holds it until the application exits. Normal application exit still returns its status, and terminating the wrapper still lets the supervisor stop its owned descendants. The startup-probe path remains explicitly bounded.

**Existing exported EXEs contain their own runner.** Rebuild affected Windows small-runner exports made with 0.22–0.26. Replacing only the converter does not patch an already exported app. The fix preserves descriptor, app UUID and save-directory conventions.

## Evidence and limits

- A normal-launch regression runs without startup-check flags, hides the original project folder, confirms the app remains alive past 2.5 seconds and waits for a successful natural exit. The former code terminated immediately with status 125.
- A purpose-built Rust Windows-API GUI fixture exercises compilation, small-runner selection, a relocated EXE, a hidden source folder, a recipient PATH without a compiler, writable app data and a real observed native window. The size comparison uses the same project with the desktop runtime forced on.
- Real-project qualification is recorded separately from fixture coverage. Headless Godot process lifetime is not a gameplay or graphics acceptance test.

The [real Godot export check](../qa/real-native-lifetime-0.27.json) observed its engine during a normal launch without probe flags, kept it running for ten seconds and verified owned-process shutdown in an isolated receiving home. The source tree was changing concurrently during export, so that run does not certify source preservation. The [local packaged converter record](../qa/local-validation-0.27.json) includes the fixed runner's SHA-256, matched against the bundled binary.

The small runner is currently a Windows x64 optimization. This change does not establish new native macOS/Linux qualification, eliminate project-specific libraries/services, or make every GUI framework self-contained.
