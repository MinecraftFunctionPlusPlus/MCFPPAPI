# Compile time functions and enum values

::: tip When to read this
This page uses [enums](../advanced/enums). You can skip it when the members have simple fixed values. A `const func` helps when several members use the same calculation.
:::

An enum binding can use a `const func` to compute a fixed value. Here the compiler converts tiers into points when defining the enum. At runtime you select a member.

```mcfpp
const func times(n: int): int { return n * 2 }

enum Scale {
    small = times(2)
    big = times(4)
}

@Run
func main() {
    print(Scale.big.data)
}
```

This prints `8`. `Scale.big.value` is its index `1` counting from zero. `Scale.big.data` holds the bound number. Bindings must be evaluable during compilation, encodable as NBT and distinct from other members.

| Goal | Use |
| --- | --- |
| Compute an enum payload | `const func` |
| Initialize a local constant | `const amount = 4 * 2` |
| Specialize a function on a known value | [`func scale<N: int>(v: int): int`](../07generic/01concrete_var) |
| Expand code at the call site | [`inline func`](./03inline-function) |
| Read a score on each call | [`func`](./01define-and-call) · [`ScoreRef`](../02base/06references) |

In 0.2.0 a local `const amount = times(4)` reports an incomplete initializer. Use a constant expression there. Native math functions can still run in game even with known arguments. See [enums](../advanced/enums) and [math functions](../minecraft/math).
