# 01 · Ranges, recursion and floats

`sumTo(5)` adds the integers from 1 through 5. The range `1..limit` includes both endpoints, so `value` takes the values 1, 2, 3, 4 and 5 in turn. Each iteration adds the current value to the same variable, `total`.

```mcfpp
func sumTo(limit: int): int {
    var total = 0
    for (value : 1..limit) {
        total += value
    }
    return total
}
```

## Where the three lines of output come from

`total` starts at `0`. The five additions bring it to `1`, `3`, `6`, `10` and finally `15`. That explains the first line printed by `main`, `sum=15`.

The second line, `factorial=120`, comes from recursion. A function is recursive when it calls itself.

```mcfpp
func factorial(value: int): int {
    if (value <= 1) { return 1 }
    return value * factorial(value - 1)
}
```

`factorial(5)` waits for `factorial(4)` before it can multiply. Each call reduces the argument by one until `factorial(1)` returns `1` directly. The waiting calls then multiply by `2`, `3`, `4` and `5` in turn, giving `120`.

The third line, `2.5`, comes from `half(5.0)`. On target 26.3, the function uses floating point division to divide `5.0` by `2.0`.

## Default bonus

The tests call `award(base: int, bonus: int = 5)`, which adds its two arguments. `award(10)` uses the default bonus of `5` and returns `15`. `award(10, 7)` supplies a bonus explicitly and returns `17`.

The in-game entry point is `/function showcase.basics:main`.

[Full source](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/01-language-basics/src/main/mcfpp/main.mcfpp) · [Tests](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/01-language-basics/src/test/mcfpp/basics_test.mcfpp)
