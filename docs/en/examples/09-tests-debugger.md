# 09 · Inspect locals during a recursive call

Each recursive call gets its own local variables. The debugger groups the parameters and locals for one call in a **stack frame**.

```mcfpp
func recurse(depth: int): int {
    var saved = depth
    if (depth > 0) { return recurse(depth - 1) + saved }
    return saved
}
```

`recurse(3)` saves `3` before calling `recurse(2)`. The inner call has its own `saved` with the value `2`. The outer call still has `3`. Once the deepest call returns `0`, each caller adds its saved value, giving `0 + 1 + 2 + 3 = 6`.

## Variables before and after the call

```mcfpp
@Run
func main() {
    var count = 1
    count = increment(count)
    var payload = {values: [2, 9]} as Payload
    var decimal: float = 1.5
    decimal += 0.5
    var result = recurse(3)
    while (count < 4) { count += 1 }
    print(count)
    print(result)
    print(payload.values[1])
}
```

In IDEA’s **Debug** mode, a breakpoint on `var result = recurse(3)` pauses execution when `payload.values[1]` already reads `9` in Watches. Stepping into the function and switching frames reveals the values of `depth` and `saved` in each call.

Back in `main`, the loop increases `count` to `4`. The three lines show the count `4`, the recursive result `6` and the second element of the list, `9`.

## The skipped test

`@BeforeEach` sets up the initial score and `@AfterEach` cleans it up. Two tests pass. The report lists `pendingFeature` as skipped because it carries `@Disabled`.

The in-game entry point is `/function showcase.debugger:main`.

[Full source](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/09-tests-debugger/src/main/mcfpp/main.mcfpp) · [Tests](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/09-tests-debugger/src/test/mcfpp/lifecycle_test.mcfpp)
