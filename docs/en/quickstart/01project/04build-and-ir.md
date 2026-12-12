---
lastUpdated: true
---

# Build output and IR

::: tip The first section covers installation
For installation, the first section covers everything you need. IR is the compiler’s intermediate representation of a program. The later sections help trace a missing function or find the source of a generated command.
:::

## Inspect the datapack

`mcfpp build` writes files to `targetPath`. This example uses `name = "hello"` and `targetPath = "build"`:

```text
build/
├── hello/
│   ├── pack.mcmeta
│   └── data/
│       ├── hello/function/
│       └── minecraft/tags/function/
├── bin.mclib
└── module.json
```

`hello/` is the datapack loaded by Minecraft. `bin.mclib` and `module.json` support library export. They remain outside the datapack directory. The target version selects the pack format and generated commands.

The compiler starts with project functions, load and tick tags, and explicit resources. It retains library functions and resources used by those references. Dynamic function targets retain the families they can select.

Use `03-linked.ir` to trace the origin, references and retention of files from `dataPath`. Development builds also support [optimization of handwritten functions and profiling](./optimization).

## Export readable compiler records

IR means intermediate representation. These text records connect source code, generated commands, and final output.

Select **MCFPP → Dump IR** in IDEA, or run:

```sh
mcfpp build --dump-ir
```

Inspect these three IR files.

| File | Content |
| --- | --- |
| `build/ir/01-compiled.ir` | Typed basic blocks, instructions, source locations, and commands for compiled functions |
| `build/ir/02-optimized.ir` | Results after entry functions and runtime initialization are arranged |
| `build/ir/03-linked.ir` | Retained resources, omitted resources, and reference sources |

A basic block is a sequence of instructions. Some functions generate Minecraft commands directly. Their records identify that path and contain the actual commands.

Select an IR path in the console to open it. You can also choose another directory:

```sh
mcfpp build --dump-ir=inspection
```

Relative directories start at the build output root. This example writes to `build/inspection/`.

## Follow a small example

```mcfpp
func add(a: int, b: int): int {
    return a + b
}

@Run
func main() {
    external count: int = 2
    print(add(count, 3))
}
```

1. Run **Dump IR**.
2. Find `add` and `main` in `01-compiled.ir`.
3. Compare entry functions and initialization in `02-optimized.ir`.
4. Check library retention reasons in `03-linked.ir`.
5. Open `main.mcfunction` in the datapack to inspect the final commands.

The compiler selects internal function names. Use source locations and call relationships to follow the result.

## Debugging, rendering and repeat builds

| Command | Files under the default output directory |
| --- | --- |
| `mcfpp build --debug-info` | A debug pack and `mcfpp.debug.json` in `build/debug/`, with source positions for stepping |
| `mcfpp build --render-info` | An optimized pack and `mcfpp.render.json` in `build/preview/`, with entry points for the renderer |

Opt into local compilation reuse with `--reuse-build` when the inputs and output are unchanged. `mcfpp test --reuse-build` can reuse the test compilation too. Each test still executes in a fresh world. See [source tests](./07source-tests).
