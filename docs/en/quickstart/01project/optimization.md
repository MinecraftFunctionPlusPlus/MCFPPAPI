# Function optimization and profiling

::: tip When to read this
A regular build applies optimizations automatically. These settings help when comparing generated commands or investigating work repeated on every tick. [Build output and IR](./04build-and-ir) explains the files used here.
:::

To find out why a handwritten function disappeared or a command stayed, compare [build records](./04build-and-ir) from the same project. These commands work with 0.2.0.

```sh
mcfpp build -O0 --dump-ir=baseline
mcfpp build -O2 --dump-ir=optimized
```

Compare `build/baseline/03-linked.ir` and `build/optimized/03-linked.ir` with the resulting `.mcfunction` files. `-O0` performs the transformations required to emit the pack. `-O1` adds local simplification, call and storage planning. The default `-O2` also tries to inline nonrecursive calls.

```toml
[optimization]
level = 2
disabledPasses = ["automatic-inlining"]
```

Add this table to `mcfpp.toml` to turn off automatic inlining. For one build use `mcfpp build --disable-pass=automatic-inlining`. Remove the entry to restore default decisions.

## Vanilla function optimization in development builds

The remaining sections describe the current compiler sources. Check for `--profile-use` in `mcfpp build --help`. The 0.2.0 release predates this option.

Suppose an administrator calls `demo:reset` manually. Its file is `src/main/resources/data/demo/function/reset.mcfunction`. Keep the ID as a root even if no other function calls it. Put `functionRoots` before the first table.

```toml
functionRoots = ["demo:reset"]
```

Use `functionRoots` for handwritten or bundled vanilla functions. Export MCFPP functions to advancements through [`entrypoints`](./06vanilla-resources). The linker follows function tags, advancement rewards and `schedule function` targets. Inlining can remove the last reference to a helper, allowing the linker to omit it.

### Opt a bundled library into optimization

Suppose `libs/math.zip` includes the tag `#math:sqrt`. List it in the top level `closedFunctionTags` array if the runtime members match the merged tag exactly. Leave it open if other packs may add or remove members.

```toml
closedFunctionTags = ["#math:sqrt"]

[[packs]]
id = "math"
kind = "datapack"
path = "libs/math.zip"
bundle = true
optimize = true
```

Handwritten project functions participate by default. `optimize = true` permits rewriting the bundled copy when those exact functions run in the world. Calls into separately installed packs have unknown effects. Every function tag stays a root. The compiler needs closed nested tags and resolved members to know the full set of calls.

### Identify scratch data and callbacks

If `math:apply` only uses its scratch score and storage during one call and macro parameter `run` can call just two functions, append this table.

```toml
[[vanillaContracts]]
function = "math:apply"
privateScores = ["#scratch math.ctx"]
privateStorage = ["math:work args"]
callbackTargets = { run = ["demo:on_value", "demo:on_empty"] }
```

- `#scratch math.ctx` pairs a holder with an objective. `math:work args` pairs a storage ID with a path. Keep return slots and state read on later ticks shared.
- `callbackTargets` lists every function or tag that the macro argument may invoke. Omit it when the set depends on arbitrary input so possible targets stay reachable.

`-O1` can combine fixed score operations and eliminate overwritten writes. `-O2` also tries inlining and macro specialization, which generates reusable bodies for known arguments. Disable specialization with `--disable-pass=vanilla-macro-specialization` or the full vanilla pass with `--disable-pass=vanilla-functions`. `-O0` and debug builds preserve vanilla commands.

## Use a trace to guide O2

1. Run `mcfpp build -O2 --dump-ir` to produce `build/ir/profile-map.json`.
2. Record a representative run of this pack in Datapack Sandbox. Place `trace.jsonl` and the matching `profile-map.json` in `profiles/demo/` under the project.
3. Run `mcfpp build -O2 --profile-use=profiles/demo --dump-ir`. Inspect origins, rewrites and retention reasons in `03-linked.ir`. If the target, function contents, line or command fails to match, the compiler falls back to static estimates.

Traces guide O2 decisions on duplication and inlining. The relative weights in `[optimization.costs]` must be finite and nonnegative. Defaults are shown below. The model distinguishes storage, entity NBT and player NBT access. It also accounts for macro commands, base cost, character count and argument count.

```toml
[optimization.costs]
command = 1.0
storage = 10.0
entityNbt = 60.0
playerNbt = 150.0
macroFunctionCommand = 1.0
macroBase = 1.0
macroCharacter = 0.01
macroArgument = 1.0
```
