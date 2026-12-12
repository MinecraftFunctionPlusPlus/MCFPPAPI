# 10 · Expand a callback macro with Kotlin

The two `func` declarations bind static methods on Kotlin’s `ShowcaseMacros`. `answer` emits an integer expression. `repeatFold` generates a loop at compile time and inlines the MCFPP callback into its body. The annotation lists the parameter types. The `Value` and `InlineFn` wrappers in the Kotlin signature determine how each argument is handled.

```mcfpp
func answer(): int = showcase.mni.ShowcaseMacros.answer
func repeatFold(times: int, initial: int, body: (int, int) -> int): int = showcase.mni.ShowcaseMacros.repeatFold

@Run
func main() {
    var total = repeatFold(4, 0) { accumulator, index -> accumulator + index }
    var value = answer()
    /scoreboard objectives add showcase_mni dummy
    /scoreboard players set #answer showcase_mni ${value}
    /scoreboard players set #total showcase_mni ${total}
    print(value)
    print(total)
}
```

## How the generated loop adds the indices

`repeatFold(4, 0)` specifies four iterations with an initial total of `0`. At runtime the pack adds the current index to the total on each iteration. The indices are `0`, `1`, `2` and `3`, so `total` ends at `6`. The first line printed by `main` is the result of `answer()`, `42`. The second is `6`.

After syncing MNI dependencies, IDEA can navigate from the `repeatFold` binding to its Kotlin implementation. There, `whileLoop` generates the loop and `inline` inserts the callback.

::: details Testing the Kotlin code and the generated pack

Kotlin/JUnit checks the helper. `verify.dps.json` runs the pack and checks both scoreboard results.

From the example repository root, run both checks with the paths to your local JARs.

```sh
node tools/verify.mjs --example 10 --mode test --compiler /path/to/MCFPP-0.2.0.jar --dsb /path/to/datapack-sandbox-cli.jar
```

:::

The in-game entry point is `/function showcase.mni:main`.

[Full source](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/10-kotlin-mni/src/main/mcfpp/main.mcfpp) · [Tests](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/10-kotlin-mni/src/test/kotlin/showcase/mni/ShowcaseMacrosTest.kt) · [ShowcaseMacros.kt](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/10-kotlin-mni/src/main/kotlin/showcase/mni/ShowcaseMacros.kt) · [verify.dps.json](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/10-kotlin-mni/verify.dps.json)
