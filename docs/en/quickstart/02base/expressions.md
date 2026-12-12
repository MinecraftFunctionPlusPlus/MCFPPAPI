# Names, expressions and operators

Names are case sensitive. Wrap a name containing dots, spaces or a keyword in backticks to treat it as one identifier. This record has one key named `a.b`.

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

This prints `7`. `{ x }` uses the variable of the same name, equivalent to `{ x: x }`. Backticks delimit the identifier and are omitted from the actual NBT key. Use [typed field projections](../minecraft/projections) with command storage.

## Common operators from highest to lowest precedence

| Operation | Syntax | Meaning |
| --- | --- | --- |
| Access | `v.x` · `v[i]` · `v?.x` · `v!!` | Field, index, safe access, asserted presence |
| Unary and views | `!ready` · `-x` · `a as T` | Negate a condition or number, select a type view |
| Multiplicative | `*` · `/` · `%` | Multiply, divide, remainder |
| Additive | `+` · `-` | Arithmetic, string or text concatenation |
| Fallback | `a ?: b` | Use the right operand only for an absent left operand |
| Order | `<` · `<=` · `>` · `>=` | Compare to produce a bool |
| Equality | `==` · `!=` | Check equality or inequality |
| Logical AND | `&&` | Both conditions hold |
| Logical OR | `\|\|` | At least one condition holds |

```mcfpp
func qualifies(base: int, bonus: int?, active: bool): bool {
    var total = base + (bonus ?: 0) * 2
    return active && total >= 10
}

@Run
func main() {
    if qualifies(4, 3, true) { print("pass") }
    if !qualifies(4, null, true) { print("retry") }
}
```

Resolve the optional bonus first and then double it. The totals are 10 and 4, producing `pass` then `retry`. Assign with `=` and compare with `==`. `+=`, `-=`, `*=`, `/=` and `%=` write back to the left operand. Use parentheses around fallback expressions in arithmetic.

## Skip or stop in a loop

```mcfpp
@Run
func main() {
    var sum = 0
    for (n: 1..8) {
        if n == 6 { break }
        if n % 2 == 0 { continue }
        sum += n
    }
    print(sum)
}
```

`continue` skips even numbers. `break` stops at 6. The sum is `1 + 3 + 5`, or `9`. `return` exits the enclosing function or callback. See [conditions and loops](./03logic-statements), [ranges](../advanced/containers) and [nullable values](../advanced/nullable).
