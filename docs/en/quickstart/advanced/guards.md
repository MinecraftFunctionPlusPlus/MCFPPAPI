# Literal types, unions and type guards

::: tip When a type guard helps
For a reward that might be missing, see [nullable values](./nullable). This page covers rewards that are present but come in several forms, such as coins and badges.
:::

Coins have an `amount` and a badge has a `title`. The **union type** `(Coins | Badge)` accepts either record. Their shared `kind` field identifies which reward is present.

## Which fields are available after a check

The function `isCoins` returns a Boolean. It also tells the compiler that `item` must be a `Coins` value when the check succeeds. A function like this is a **type guard**.

```mcfpp
data Coins { var kind: "coins"; var amount: int }
data Badge { var kind: "badge"; var title: string }

func isCoins(item: (Coins | Badge)): item is Coins {
    return item.kind == "coins"
}

func show(item: (Coins | Badge)) {
    if isCoins(item) {
        print(item.amount)
        return
    }
    print(item.title)
}

@Run
func main() {
    var first: Coins = { kind: "coins", amount: 12 }
    var second: Badge = { kind: "badge", title: "Explorer" }
    show(first)
    show(second)
}
```

In a type position, `"coins"` allows that exact string. This is a **literal type**. It helps the compiler work out which fields are available along each path.

| Location | Known type | Available fields |
| --- | --- | --- |
| Start of `show` | Either reward | The shared `kind` field |
| Inside `if isCoins(item)` | `Coins` | `kind` and `amount` |
| After the `if` | `Badge`, because the coin branch already returned | `kind` and `title` |

The first call prints `12` and the second prints `Explorer`. The author of a guard declaring `item is Coins` must make the check accurate. Negating a condition swaps the paths. Reassigning `item` means it needs a fresh check.

## Narrow a list while filtering

Keep the types and `isCoins` above and replace `main` with this entry point.

```mcfpp api=mcfpp-reference
@Run
func main() {
    var a: Coins = { kind: "coins", amount: 12 }
    var b: Badge = { kind: "badge", title: "Explorer" }
    var rewards: list<(Coins | Badge)> = [a, b]
    var payouts: list<Coins> = rewards.filter(isCoins)
    print(payouts[0].amount)
}
```

`payouts` contains only the first record. You can also write `rewards.filter { it.kind == "coins" }`. A single comparison that decides every branch can infer a guard. Other boolean conditions may filter values while keeping the original element type.

## Choose a field constraint

- `var level: (1 | 2) = 1` can later hold `2`. `level + 10` yields an ordinary `int`. `const` preserves the literal type. `var level = 1` infers `int`.
- `(int | string)` supports comparison, printing and NBT encoding. Select a branch before arithmetic. Writes to a shared field must satisfy every alternative.
- `(A & B)` requires both sets of fields. Incompatible required fields admit no value. See [structural types](./structural-types). [Enum members](./enums) can also serve as literal types.
