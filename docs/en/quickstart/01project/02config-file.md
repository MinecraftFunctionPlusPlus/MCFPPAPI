---
lastUpdated: true
---

# Project configuration

::: tip Using the defaults
A new project can build with its defaults. If you only need a different Minecraft version, look for `version` below. The path settings become useful when you organize source and resources into separate directories.
:::

Use `mcfpp.toml` in the project root. The CLI searches parent directories for this file. Use `--project` to select a project explicitly.

## A complete configuration

```toml
schema = 1
name = "hello"
namespace = "hello"
version = "26.3"
description = "My first MCFPP datapack"
sourcePath = "src/main/mcfpp"
dataPath = "src/main/resources/data"
assetsPath = "src/main/resources/assets"
targetPath = "build"

[toolchain]
version = "java25-v1"

[mni]
enabled = false
```

| Field | Purpose |
| --- | --- |
| `schema` | Configuration format version, currently `1` |
| `name` | Project name and output datapack directory name |
| `namespace` | Default namespace |
| `version` | Minecraft target for this build, default `26.3` |
| `description` | Datapack description |
| `sourcePath` | Directory that contains MCFPP source files |
| `dataPath` | Extra resources copied into the datapack's `data/` directory |
| `assetsPath` | Client assets for the companion `<name>-resources` pack |
| `entrypoints` | Public Minecraft function IDs mapped to MCFPP top-level functions |
| `resourceOverrides` | Resource paths explicitly allowed to replace generated output |
| `targetPath` | Build output directory inside the project |
| `toolchain.version` | Toolchain identifier used by the CLI |
| `mni.enabled` | Enables Kotlin MNI sources and dependencies |

Paths are relative to the project root. The compiler reads `.mcfpp` files recursively. Use a separate output directory, such as `build` or `out`. `mcfpp clean` deletes this directory.

## Compiler options

Set compiler options in the top-level `args` array. Place this line before the first `[table]`:

```toml
args = ["-level=INFO", "--dump-ir"]
```

Command options override matching options in the file:

```sh
mcfpp build -level=WARN
mcfpp build --dump-ir=inspect
mcfpp --project ./hello build
```

`--dump-ir=inspect` writes IR to `build/inspect/`. See [Build output and IR](./04build-and-ir).

## Select output and runtime checks

By default a build produces a datapack and a library. For a datapack alone with both checks enabled, put the first two lines before the first table in `mcfpp.toml` and append `[behavior]` at the end. If the table already exists, add its keys there.

```toml
noDatapack = false
noMcLib = true

[behavior]
checkedNbtPath = true
checkedMath = true
```

To [export only a library](../10library/02export-library), set `noDatapack = true` and `noMcLib = false`. Entry checks apply when building a datapack.

| Option, off by default | When to enable it | CLI override |
| --- | --- | --- |
| `checkedNbtPath` | A dynamic string appended to an address may start with `[` or `{`. The runtime chooses the separator and rejects an empty fragment. For known indices, use [typed access](../minecraft/projections) | `--checked-nbt-path` |
| `checkedMath` | Check dynamic integer division by zero on older targets or the domain of roots and floating point powers on 26.3 | `--checked-math` |

Use `mcfpp build --no-checked-math` to disable math checks for a single build. The compiler still validates known NBT paths.

## Dependencies and MNI

Declare MCFPP libraries and JVM dependencies in `mcfpp-packages.json`. The CLI updates `mcfpp.lock` and the MNI project's `mcfpp-mni.lock`. Commit configuration, dependency declarations, and lockfiles.

The `[mni]` table supports JVM repositories, plugins, and Gradle extensions. See [Gradle and Kotlin builds](../12gradle/01gradle-configuration).

See [Minecraft target versions](../minecraft-versions) for version conditions.

For advancement rewards, function tags and client assets, see [Vanilla resources and entry points](./06vanilla-resources).
