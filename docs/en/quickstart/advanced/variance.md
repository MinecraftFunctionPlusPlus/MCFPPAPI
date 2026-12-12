---
lastUpdated: true
---

# Generic in and out: when types can substitute

::: tip When to read this
For a regular [`Box<T>`](../07generic/03generic_class), plain `T` is sufficient. The distinction between `in` and `out` matters when a function expects a container of a related type.
:::

Suppose a coin is one kind of reward. A source that gives out only coins works for anyone expecting to receive a reward. A container that accepts every reward can also take coins. The direction of substitution depends on whether the caller reads or writes a value.

```mcfpp
abstract data Source<out T> {
    abstract func read(): T
}

abstract data Sink<in T> {
    abstract func accept(value: T)
}

data Box<T> { var value: T }
```

Suppose `CoinReward` has the fields required by `Reward`.

| What the caller does | Expected type | Also accepts |
| --- | --- | --- |
| `out T` reads a reward | `Source<Reward>` | `Source<CoinReward>` |
| `in T` writes a coin | `Sink<CoinReward>` | `Sink<Reward>` |

The same `Box<T>` field can be read and written, so its type parameter stays invariant. Writing a different reward through a `Box<Reward>` view would break the original `Box<CoinReward>` contract. See [generic data templates](../07generic/03generic_class) for a complete example of creating and reading a `Box`.
