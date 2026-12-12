---
lastUpdated: true
---

# 泛型的 in 与 out：哪些类型可以互换

::: tip 可以稍后阅读
声明普通的 [`Box<T>`](../07generic/03generic_class) 时，直接写 `T` 即可。只有要把装有某种奖励的容器传给接受另一种容器的函数时，才需要考虑 `in` 和 `out`。
:::

假设金币是一种奖励。一个专门发放金币的来源，可以交给任何只需要领取奖励的调用者。一个能接收所有奖励的容器，当然也能接收金币。两句话中的替换方向正好相反，区别在于调用者是从中取值，还是向里放值。

```mcfpp
abstract data Source<out T> {
    abstract func read(): T
}

abstract data Sink<in T> {
    abstract func accept(value: T)
}

data Box<T> { var value: T }
```

假设 `CoinReward` 满足 `Reward` 的字段要求。

| 调用者的操作 | 需要的类型 | 也可以传入 |
| --- | --- | --- |
| `out T` 只读出奖励 | `Source<Reward>` | `Source<CoinReward>` |
| `in T` 只写入金币 | `Sink<CoinReward>` | `Sink<Reward>` |

`Box<T>` 的同一字段既能读也能写，因此保留不变类型参数 `T`。把 `Box<CoinReward>` 当作 `Box<Reward>` 写入其他奖励，会破坏原字段的类型约束。[泛型数据模板](../07generic/03generic_class)展示了读取和创建 `Box` 的完整例子。
