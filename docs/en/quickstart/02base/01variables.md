# Variables and types

Use `var` for changing values, `const` for configuration known at compile time and `external` to require runtime storage in the game. Write the type after the name or let an initializer determine it.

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

`Points` is an alias for `int`. `bonus` infers `int`. Lives rise from 3 to 5, within the limit of 10, so this prints `5`. `external` requests runtime storage. To share a named scoreboard with vanilla commands, use [`ScoreRef`](./06references).

## Choose a type

| Value | Type | Example |
| --- | --- | --- |
| Whole numbers, decimals, conditions | `int` · `float` · `bool` | `42` · `1.5f` · `true` |
| Native NBT numbers | `byte` · `short` · `long` · `double` | `1b` · `2s` · `3L` · `4.5d` |
| Plain strings, chat components | `string` · `text` | `"hello"` · [`Text.of("hello")`](/en/api/stdlib/text) |
| Ordered or keyed data | `list<int>` · `dict<int>` · `map<int>` | `[1, 2]` · `{ red: 1 }` · [Map](../08nbt/04map) |
| Records and raw tags | `{ x: int }` · `nbt` | `{ x: 3 }` |
| Targets and positions | `selector` · `entity` · `pos3` | `@a` · `entityByName("Alex")` · `~ ~1 ~` |
| Displacement | `ivec3` · `fvec3` | [`ivec3(1, 0, 0)`](../minecraft/vectors) |
| Optional number | `int?` | [`var delay: int? = null`](../advanced/nullable) |
| Behavior | `(int) -> int` | [`{ it * 2 }`](../04function/05lambda) |

An `int` promotes to `float`. Use [conversion functions such as `toInt`](../advanced/conversions) for decimals or NBT shorts before integer arithmetic. `as` selects an access view. Use [`data`](../09template/01define-and-instantiate) for a named record.

## Initialize and copy values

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

Expect `2` and `3`. Ordinary assignment copies values. `const` requires a complete initializer known at compile time and protects fields and indices. Copying into an independent `var` allows ordinary field writes. Constant fields declared by the template stay protected.

`var count` has neither a type nor an initializer. Use `var count = 0` or declare `var count: int` and assign it on every reachable path before reading. For an intentionally missing value declare `var count: int?`.

`object` exposes only the members of the common supertype. `any` allows operations on a uniquely known underlying type. For an unknown source, select an explicit view. `nbt` represents raw tags. Use [unions and guards](../advanced/guards) for a finite set of shapes.
