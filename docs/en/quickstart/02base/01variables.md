# Variables and types

A variable gives a value a name. A program that calculates rewards can call a player's score `score` and use that name to read or update it.

```mcfpp
@Run
func main() {
    var score = 3
    print(score)
    score = score + 2
    print(score)
}
```

The line `var score = 3` creates a variable and gives it the initial value `3`. The first `print` reads that value.

`score = score + 2` is an **assignment**. It evaluates the right side with the old value, giving `3 + 2`, then stores the result in `score`. The second `print` reads `5`. An update uses the existing name directly.

## What a type tells you

The initial value `3` is an integer, so the compiler gives `score` the type `int`. This is **type inference**. You can also state the type after a colon, as in `var score: int = 3`. Both declarations give the variable the same type.

| Use | Type | Example |
| --- | --- | --- |
| Counts and scores | `int` | `3` |
| Heights and speeds | `float` | `1.5f` |
| Whether a condition holds | `bool` | `true`, `false` |
| Names and messages | `string` | `"Alex"` |

The type determines how an operation works. `3 + 2` adds numbers, while `"3" + "2"` joins two strings into `"32"`. Digits inside quotes are text.

## Values that change and values that stay fixed

```mcfpp
@Run
func main() {
    const bonus = 2
    var score = 3
    score += bonus
    print(score)
}
```

The bonus is fixed, so `bonus` uses `const`. Its value must be known during compilation and cannot be reassigned. The running total uses `var` because it changes. Here `score += bonus` means `score = score + bonus`.

You can also declare `var count: int` and assign a value later. Every [branch](./03logic-statements) that reaches a read must have supplied a value first. The declaration `var count` alone gives the compiler too little information to infer a type.

## Assignment and copies

Ordinary assignment copies a value. This also applies to a record with several fields. Here `lives` is a field and the dot selects it for reading or writing.

```mcfpp
@Run
func main() {
    const defaults = { lives: 3 }
    var player = defaults
    player.lives -= 1
    print(player.lives)
    print(defaults.lives)
}
```

The output is `2` followed by `3`. The `const` on `defaults` protects its fields and indexed elements. `player` has its own copy. A field declared constant by a [data template](../09template/01define-and-instantiate) stays constant even in a copy.

## Other declarations and types

::: details Type aliases and runtime storage

```mcfpp
typealias int as Points

@Run
func main() {
    const limit = 10
    var lives: Points = 3
    var bonus = 2
    external score: int = 0
    lives += bonus
    if lives <= limit { score += lives }
    print(score)
}
```

`typealias int as Points` gives `int` another name. The value of `lives` rises from `3` to `5`. It stays within the limit, so `score` receives `5`.

The compiler can evaluate some variable operations while building the pack. `external` requires actual reads and writes at runtime. Use [`ScoreRef`](./06references) to work with a specific holder and objective.

:::

::: details Game data, collections and function types

| Use | Type | Example |
| --- | --- | --- |
| NBT numbers | `byte` · `short` · `long` · `double` | `1b` · `2s` · `3L` · `4.5d` |
| Chat components | `text` | [`Text.of("hello")`](/en/api/stdlib/text) |
| Ordered or keyed data | `list<int>` · `dict<int>` · `map<int>` | [Lists](../08nbt/02list) · [Dictionaries](../08nbt/03dict) · [Maps](../08nbt/04map) |
| Structures and raw tags | `{ x: int }` · `nbt` | `{ x: 3 }` |
| Targets and positions | `selector` · `entity` · `pos3` | `@a` · `entityByName("Alex")` · `~ ~1 ~` |
| Displacements | `ivec3` · `fvec3` | [`ivec3(1, 0, 0)`](../minecraft/vectors) |
| Optional numbers | `int?` | [`var delay: int? = null`](../advanced/nullable) |
| Callable values | `(int) -> int` | [`{ it * 2 }`](../04function/05lambda) |

An `int` can widen to `float`. To get an integer from a decimal or use a `short` in arithmetic, see [conversion functions such as `toInt`](../advanced/conversions). Use `as` to select a type view.

`object` is a common supertype and exposes its declared members. With `any`, operations on the actual type are available when that type is unambiguous. Otherwise choose a view explicitly. `nbt` represents a raw tag. For a known set of possible records, see [unions and guards](../advanced/guards).

:::
