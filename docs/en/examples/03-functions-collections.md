# 03 · Calculate rewards with collection callbacks

Only even scores earn coins, at five coins per point. `rewardTotal` selects the eligible scores, converts them to coins and adds the amounts. The code in braces after `filter`, `map` and `fold` supplies a [callback](../quickstart/advanced/collections) that tells the list how to process its elements.

```mcfpp
func rewardTotal(values: list<int>): int {
    var multiplier = 5
    var rewards = values.filter { it % 2 == 0 }.map { it * multiplier }
    return rewards.fold(0) { total, value -> total + value }
}
```

## From a list of scores to a total

`main` passes in `[1, 2]`. In the first two callbacks, `it` refers to the current element.

| Operation | Calculation | Result |
| --- | --- | --- |
| `filter` | Only `2` has a remainder of zero when divided by 2 | `[2]` |
| `map` | Multiply `2` by `multiplier`, which is `5` in the enclosing function | `[10]` |
| `fold` | Add the current `value` to `total`, which starts at `0` | `10` |

This is the result checked by `filteredRewards`. With input `[1, 3]`, no score passes the filter. The callback in `fold` never runs, so the result is the initial value, `0`.

Another test, `doubledTotal`, doubles both elements to get `[2, 4]`. Their sum is `6`.

## Working with a known string

The last line printed by `main` is `mcfpp`. In `const label = "  MCFPP  ".trim().lowercase()`, the first call trims the spaces and the second lowercases ASCII letters. Both operations require compile-time input. For runtime strings, operations such as `length()`, `substring` and equality also accept dynamic values.

## Entry point and source

The in-game entry point is `/function showcase.collections:main`.

[Full source](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/03-functions-collections/src/main/mcfpp/main.mcfpp) · [Tests](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/03-functions-collections/src/test/mcfpp/collections_test.mcfpp)
