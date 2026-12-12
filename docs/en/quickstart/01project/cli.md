# Command line and REPL

Run `mcfpp` in a project or a subdirectory. The CLI looks up the directory tree for `mcfpp.toml`. Pass a directory or configuration file explicitly with `mcfpp --project ./hello build`. Use `mcfpp --help` to list commands or `mcfpp build --help` for one command’s options.

## Inspect commands interactively

Run `mcfpp repl` and enter the following lines at the prompt. The terminal shows generated Minecraft commands. To observe world state, run [source tests](./07source-tests) or install the pack in a world.

```text
mcfpp> var n = 2
mcfpp> print(n + 1)
mcfpp> :show
mcfpp> :show repl:main.mcfpp__top__
mcfpp> :undo
mcfpp> print(n * 5)
mcfpp> :quit
```

The first `print` produces a command containing `tellraw @a "3"`. `:undo` removes the last successful code submission, so `n` is still available and the second print yields `10`. Appending code shows new commands. Redefining a function with the same signature shows affected functions in full. Failed submissions preserve earlier definitions.

| Action | Effect |
| --- | --- |
| `Tab` · `Ctrl+R` · `↑` | Complete names and members, search history, recall the previous input |
| `...>` · `Ctrl+C` | Continue a multiline snippet or cancel the current edit |
| `:show` · `:show ID` | List functions or show the full command file |
| `:reset` · `:help` · `:quit` | Clear session code, get help or exit |

```sh
mcfpp repl --mc-version 1.21.8 -O0
mcfpp repl --project . --locked --offline
echo "print(6 * 7)" | mcfpp repl
```

The first command selects a standalone target and optimization level. The second loads the project target, sources, dependencies and local MNI. It needs current locks and cached artifacts. Restart after changing project files. The third pipes UTF-8 code into the compiler. Output goes to stdout and diagnostics to stderr. Temporary output is removed on exit. History lives in `~/.mcfpp/repl.history`.

## Choose a command

| Command | Purpose and result |
| --- | --- |
| `init hello` · `init hello --mni` | [Create a project](./01create-project), optionally with a Kotlin macro, binding and tests |
| `add` · `remove` | Change [package dependencies](../10library/01import-and-use). Use `--mni` for JVM dependencies |
| `install` · `update` | Prepare locked dependencies or refresh versions within declared ranges |
| `build` · `clean` | [Build a pack and library](./04build-and-ir) or remove output under `targetPath` |
| `test --list` · `test` | Discover tests or execute them and write reports |
| `debug --stdio` | Start the [debug adapter](./debugging) for a DAP client |
| `ide-model --json` | Prepare dependencies and export the source, toolchain and dependency model to editors |
| `doc` | Generate offline HTML and JSON from [`///` comments](../13doc/01doc-comment) |
| `submit --dry-run` | [Prepare a review package](../10library/02export-library) locally in `.mcfpp/submission/` |

## Control compilation

```sh
mcfpp build -O0 --dump-ir=baseline
mcfpp build -O2 --dump-ir=optimized
mcfpp build --checked-math --checked-nbt-path
```

`-O0`, `-O1` and `-O2` select the optimization level. The default is 2. Compare the [IR](./04build-and-ir) in `build/baseline` and `build/optimized`. Use `--disable-pass=<id>` to isolate an optional pass. `-maxWhileInline` limits loop expansion and defaults to 32.

- `--checked-math` adds selected runtime checks such as integer division by zero on older targets and domains for square roots and floating powers on 26.3. `--checked-nbt-path` checks dynamic path segments and separators. Both default to off.
- `--reuse-build` reuses compilation when inputs and outputs match. `--no-reuse-build` forces compilation. `--locked` requires valid locks and prevents rewriting them. `--offline` blocks downloads.
- `-dumpMacroExpansion` shows expanded macros. `-macroMaxDepth` and `-macroMaxNodes` default to 64 and 100000. `-level=DEBUG` enables detailed logs and `-printAll` prints compilation results.
- `--run-info` writes `mcfpp.run.json` alongside regular output. `--debug-info` and `--render-info` generate [debug and preview](./debugging) output. `--stack-leak-check` checks for leftover call frames each tick.
