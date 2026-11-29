# Make App starter projects

These small original examples are MIT licensed. They are optional learning material; the public converter remains open source.

| Project | What it demonstrates | Requirements while creating |
| --- | --- | --- |
| Glass Notes | A local browser app with automatic note saving and text export | No project dependencies |
| CSV Summary | A Python console report using an included sample | Make App prepares a supported Python runtime |
| Orbital Garden | A small Godot game with local best-score saving | Godot 4 and matching export templates available to Make App |

Choose an example's folder in Make App and create its app. Use a stable project folder for later rebuilds: moving the source folder changes its default local identity lookup. The finished exported file can move freely. Browser notes use the same app's browser storage; the game uses Godot's `user://` storage. Copies of an exported app share code, not the original user's notes or saved game.

Current native qualification is Windows x64. macOS/Linux packaging and mobile web behavior require their corresponding supported host and acceptance. The native converter is an unsigned preview; these examples do not imply publisher signing or universal project compatibility.
