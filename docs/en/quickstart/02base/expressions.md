# Expressions and operators

An **expression** is code that produces a value. `score` reads the current score, `score + 2` computes a new score and `score >= 10` tells you whether the score reaches a threshold.

## Arithmetic and parentheses

```mcfpp
@Run
func main() {
    var base = 4
    var bonus = 3
    print(base + bonus * 2)
    print((base + bonus) * 2)
}
```

Multiplication comes before addition. The first call prints `10` because only the bonus doubles. The parentheses in the second call make `4 + 3` happen first, doubling the total to `14`.

Addition, subtraction, multiplication and division use `+`, `-`, `*` and `/`. The remainder operator `%` is useful for divisibility checks. For instance, `7 % 2` gives `1`.

## Assignment and comparison

| Code | Meaning |
| --- | --- |
| `score = 10` | Store `10` in `score` |
| `score += 2` | Store the result of `score + 2` back in `score` |
| `score == 10` | Check whether the score is exactly `10` |
| `score >= 10` | Check whether the score is at least `10` |

`-=`, `*=`, `/=` and `%=` also write back to the variable. A comparison produces `true` or `false`, which makes it useful as an [`if` condition](./03logic-statements).

## Combining conditions

Suppose `active` is true during an event and the score is `8`.

- `active && score >= 10` requires both conditions. The score is too low, so the result is `false`.
- `active || score >= 10` needs at least one condition to hold. The event is active, so the result is `true`.
- `!active` reverses the truth value. Here it gives `false`.

## Syntax reference

::: details Operator precedence, highest first

| Operation | Syntax |
| --- | --- |
| Access | `v.x` · `v[i]` · `v?.x` · `v!!` |
| Unary and type views | `!ready` · `-x` · `a as T` |
| Multiplication, division and remainder | `*` · `/` · `%` |
| Addition, subtraction and concatenation | `+` · `-` |
| Default for a missing value | `a ?: b` |
| Ordering | `<` · `<=` · `>` · `>=` |
| Equality and inequality | `==` · `!=` |
| Logical AND | `&&` |
| Logical OR | `\|\|` |

If a bonus may be missing, `base + (bonus ?: 0) * 2` supplies `0` for a missing bonus before multiplying it by `2`. See [nullable values](../advanced/nullable) for `?:` and `?.`.

:::

::: details Names containing dots, spaces or keywords

Names are case sensitive. Usually `a.b` selects field `b` of `a`. If the whole string `a.b` is one field name, enclose it in backticks.

```mcfpp
data Packet {
    var `a.b`: int
}

func pack(`a.b`: int): Packet {
    return { `a.b` }
}

@Run
func main() {
    var packet = pack(4)
    packet.`a.b` += 3
    print(packet.`a.b`)
}
```

The example updates a single field and prints `7`. The shorthand `{ x }` fills a field from a variable of the same name, just like `{ x: x }`. Backticks delimit a name and are absent from the actual NBT key. See [data templates](../09template/01define-and-instantiate).

:::
