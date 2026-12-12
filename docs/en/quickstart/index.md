---
prev: false
---

# MCFPP developer guide

MCFPP is a language for writing Minecraft Java Edition datapacks. You can write vanilla commands directly in your source and use variables, conditions and functions to organize them. For example, a function can calculate a score and decide whether to issue a reward.

## From source to game

```mcfpp
@Run
func main() {
    /say Welcome
}
```

This defines a function called `main`. The braces enclose the code that runs when someone calls it. `@Run` marks the function as an entry point that can be called manually.

**At build time**, MCFPP reads the `.mcfpp` source files, translates the functions into Minecraft commands and writes a datapack.

**At runtime**, Minecraft loads the datapack. In a project with the namespace `hello`, the game broadcasts `Welcome` when a player runs `/function hello:main`. This is why a source change takes effect only after you rebuild and update the pack in the world.

## Finding your way

[Build and run a datapack](./01project/01create-project) covers installation, project files and calling a function in the game. To read about the language, start with [variables and types](./02base/01variables). Examples with their own `main` stand on their own unless stated otherwise.

- **Reading a program** — [Expressions](./02base/expressions) compute values, [conditions and loops](./02base/03logic-statements) control which statements run, and [functions](./04function/01define-and-call) let other code reuse that logic.
- **Organizing data** — A [list](./08nbt/02list) holds a sequence of values. A [data template](./09template/01define-and-instantiate) describes their fields. The [reward example](../overview) uses both.
- **Controlling the game** — [Commands](./02base/05original-command) describe the action. [Entry points](./02base/04top-statements) determine when it runs. The [execution context](./minecraft/entities) determines who runs it and where.

## Looking up a topic

| Topic | Documentation |
| --- | --- |
| Game state | [Score and NBT addresses](./02base/06references) · [Command results](./minecraft/read-results) |
| Messages and animations | [Text components](../api/stdlib/text) · [Displays and scheduling](./minecraft/displays) |
| Tools | [CLI](./01project/cli) · [IDEA](./01project/03idea) · [Troubleshooting](./01project/05troubleshooting) |
| Checking behavior | [Source tests](./01project/07source-tests) · [Debugging and previews](./01project/debugging) |
| Existing features | [Standard library](../api/reference/) · [Example projects](../examples/) |
| Extending a project | [Using libraries](./10library/01import-and-use) · [Kotlin MNI](./11mni/01mni-framework) |

## Versions

Examples use **MCFPP 0.2.0, JDK 25 and Minecraft 26.3**. The browser [Playground](/en/playground) also targets 26.3 and bundles compiler 0.1.0. Use the local 0.2.0 compiler for the entry points and library features in this guide. See [target versions](./minecraft-versions) for other game versions.

::: details Topics for projects moving to 0.2.0

- [`@Run` and loading](./02base/04top-statements) · [Advancements, resources and external packs](./01project/06vanilla-resources)
- [Nullable values](./advanced/nullable) · [`dat()`, `path<T>()` and `view<S>()`](./minecraft/projections)
- [Vectors and quaternions](./minecraft/vectors) · [Entity task pools](./minecraft/entity-pools)
- [Test scenes](./01project/07source-tests) · [Exporting and submitting libraries](./10library/02export-library)

:::
