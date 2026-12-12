# Command line and REPL

::: tip First build
After editing your source, run `mcfpp build` in the project directory. [Build and run a datapack](./01create-project) covers setup and the first run. The REPL below is useful when you want to see which commands an expression generates.
:::

`mcfpp` searches the current directory and its parents for `mcfpp.toml`. For example, running `mcfpp build` from `hello/src` finds the `hello` project. From outside the project, `mcfpp --project ./hello build` selects a directory explicitly. The `--project` option also accepts a configuration file path.

`mcfpp --help` lists the available commands. Place `--help` after a command, as in `mcfpp build --help`, to see its options.

## Inspect commands interactively

The REPL is an interactive compiler. Running `mcfpp repl` starts a session that remembers variables between inputs. In the example below, `mcfpp>` is the terminal prompt.

```text
mcfpp> var n = 2
mcfpp> print(n + 1)
mcfpp> :show
mcfpp> :show repl:main.mcfpp__top__
mcfpp> :undo
mcfpp> print(n * 5)
mcfpp> :quit
```

The first `print` generates a command containing `tellraw @a "3"`. This shows how the game would display `3`. To observe world state, run [source tests](./07source-tests) or install the pack in a world.

`:show` only inspects the result, so `:undo` removes `print(n + 1)`. The value of `n` is still `2`. The next `print` generates a command that displays `10`.

Appending code shows only new commands. Redefining a function with the same signature shows affected functions in full. Failed submissions preserve earlier definitions.

| Action | Effect |
| --- | --- |
| `Tab` · `Ctrl+R` · `↑` | Complete names and members, search history, recall the previous input |
| `...>` · `Ctrl+C` | Continue a multiline snippet or cancel the current edit |
| `:show` · `:show ID` · `:undo` | List functions, show the full command file or undo the last successful code submission |
| `:reset` · `:help` · `:quit` | Clear session code, get help or exit |

::: details Select a different target, load a project or pipe in code

| Command | Session behavior |
| --- | --- |
| `mcfpp repl --mc-version 1.21.8 -O0` | Start a standalone session targeting 1.21.8 at optimization level 0 |
| `mcfpp repl --project . --locked --offline` | Load the current project's target, sources, dependencies and local MNI. This requires valid locks and cached artifacts. Restart after changing project files |
| `echo "print(6 * 7)" \| mcfpp repl` | Read UTF-8 source from a pipe, send compiler output to stdout and diagnostics to stderr |

The REPL removes temporary output on exit and keeps the session history in `~/.mcfpp/repl.history`.

:::

## Choose a command

Each command starts with `mcfpp`. For example, the full command for `test --list` is `mcfpp test --list`.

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
