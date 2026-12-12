# Score operations and NBT views

::: tip When to read this
[Address references](../02base/06references) covers reading and writing a single value. This page is useful when combining scores or repeatedly accessing the same group of NBT fields.
:::

An address records where data lives. After `var saved = current`, both variables point to the same location. Calling `saved.set(3)` changes the value stored there.

## Cap a reward

```mcfpp api=mcfpp-reference
@Run
func main() {
    /scoreboard objectives add demo_points dummy
    const total = scoreRef("#total", "demo_points")
    const bonus = scoreRef("#bonus", "demo_points")
    total.set(15)
    bonus.set(8)
    total += bonus
    total.min(20)
    total.tryRead { n -> print(n) }
    bonus.set(0)
    var found = bonus.tryRead { n -> print(n) }
    if found { print("present") }
}
```

The first run prints `20`, `0` and `present`. Replace `bonus.set(0)` with `/scoreboard players reset #bonus demo_points` to skip both the callback and final message. Arithmetic treats a missing score or entity as zero. Use `tryRead` to preserve the distinction.

| Update the score | Equivalent method or effect |
| --- | --- |
| `a += b` · `a -= b` | `a.add(b)` · `a.subtract(b)` |
| `a *= b` · `a /= b` · `a %= b` | `multiply` · `divide` · `modulo` |
| `a.increase()` · `a.decrease(3)` | Add one by default, subtract three |
| `a.min(20)` · `a.max(0)` | Upper bound 20, lower bound 0 |
| `a.set(b)` · `a.swap(b)` | Copy a score or swap two scores |

An ordinary `a + b` yields an `int` and comparisons yield `bool`. Compound assignments update the left score and accept `int` or `ScoreRef` operands. Division rounds down. A zero divisor fails the command.

## Select fields from a root

```mcfpp api=mcfpp-reference
import mcfpp.minecraft.resource:Storage

data Stats {
    var wins: int
    var `best.time`: int
}

@Run
func main() {
    /data modify storage demo:game player set value {wins:2,"best.time":50}
    var root = Storage("demo:game").dat<nbt>()
    var player = root.path<Stats>("player")
    var stats = player.view<Stats>()
    stats.wins = 3
    stats.`best.time`.set(42)
    var backup = nbtStorageRef<Stats>("demo:game", "backup")
    backup.copyFrom(player)
    player.remove()
    backup.tryRead { saved -> print(saved.wins) }
}
```

Inspect `/data get storage demo:game`. Expect `backup` to contain `wins:3` and a single key `best.time` with value `42`. The `player` node is gone. `copyFrom` copies contents and preserves the destination if the source is missing. Writing a compound replaces the whole node. Write one field to preserve its siblings.

- `dat<S>()` selects a root view. `view<S>()` selects a layout at the current node. `path<T>(p)` appends a path and returns `NBTRef<T>`. `view<nbt>()` restores a raw view.
- Entity field names are case sensitive. `target.dat().Air` is an `NBTRef<short>`. `blockAt("minecraft:overworld", 0 64 0).dat<nbt>()` selects a block root and rounds absolute coordinates down.
- Indices, paths and target arguments are captured once. Moving list contents leaves the index fixed. External NBT must match the selected layout. `tryRead` reports whether the read succeeded. Borrowed addresses from `ctx.executor` or `ctx.block` stay within the synchronous call.
