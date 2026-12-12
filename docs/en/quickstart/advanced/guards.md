# Literal types, unions and type guards

Use `mcfpp build` in a project targeting Minecraft 26.3. Run each example with a `main` function separately. For missing output, see [troubleshooting](../01project/05troubleshooting#run-info).

A list can hold several reward shapes. Give each record a fixed `kind` so a branch can use the fields of one specific shape.

## Describe a check with a function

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

This prints `12` and `Explorer`. In a type position, `"coins"` admits that one string. `(Coins | Badge)` accepts either record. Before the check both guarantee a `kind`, while only `Coins` guarantees an `amount`.

`item is Coins` names the ordinary parameter `item`. The body returns a `bool` and must classify it correctly. Calling the guard directly in the condition narrows the true branch to `Coins` and excludes it in the false branch. After the early return, `title` is available. Negating the condition swaps the branches. Reassignment invalidates the earlier conclusion.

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
