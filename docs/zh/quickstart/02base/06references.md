---
lastUpdated: true
---

# Minecraft 地址引用

::: tip 可以稍后阅读
只在函数内部计算分数时，[普通变量](./01variables)已经够用。当几个函数需要读写游戏里的同一个分数或 NBT 字段时，地址引用才派得上用场。
:::

`ScoreRef` 保存一个计分项的地址。`NBTRef<T>` 保存一个 NBT 地址，`T` 表示读写的数据类型。将引用传给函数后，函数可以更新对应的游戏数据。

## 更新一个计分项

```mcfpp api=mcfpp-reference
func increase(counter: ScoreRef) {
    counter.tryRead { previous ->
        counter.set(previous + 1)
    }
}

@Run
func main() {
    /scoreboard objectives add points dummy
    /scoreboard players set counter points 0

    const counter = scoreRef("counter", "points")
    increase(counter)
    /scoreboard players get counter points
}
```

`points` 是记分项，`counter` 是这条分数的持有者。`scoreRef("counter", "points")` 用这两个名字确定要改哪条分数。

游戏里的分数初始为 `0`。`tryRead` 读到了这个零，就把它作为 `previous` 交给花括号中的[回调](../04function/05lambda)。`set(previous + 1)` 把 `1` 写回原处，最后的查询就能读到 `1`。如果持有者还没有这条分数，回调会被跳过。

## 读取和更新 NBT

```mcfpp api=mcfpp-reference
@Run
func main() {
    /data modify storage demo:state counter set value 5

    const counter = nbtStorageRef<int>("demo:state", "counter")
    var found = counter.tryRead { previous ->
        counter.set(previous + 1)
    }
    print(found)
}
```

`tryRead` 读取一次数据，返回是否读取成功。成功时，它立即调用回调，并将读到的值作为参数。零值也是成功的读取。数据缺失时，返回 `false`。

回调参数是读到的值。通过 `counter.set(...)` 将修改写回目标。`set` 返回 `void`。外部 NBT 的实际内容应符合声明的 `T`。

## 地址的创建方式

| 表达式 | 目标 |
| --- | --- |
| `scoreRef(holder, objective)` | 计分持有者与计分项 |
| `nbtStorageRef<T>(id, path)` | 命名 storage 中的路径 |
| `nbtEntityRef<T>(target, path)` | 实体 NBT 路径 |
| `nbtBlockRef<T>(dimension, x, y, z, path)` | 指定维度和绝对坐标的方块 NBT |
| `target.score[objective]` | 实体分数 |
| `target.dat().Air` | 按原始大小写选择实体的 Air 字段 |

## 复制与改指向

```mcfpp api=mcfpp-reference
@Run
func main() {
    /scoreboard objectives add points dummy

    var current = scoreRef("first", "points")
    var saved = current
    current = scoreRef("second", "points")

    saved.set(5)
    current.set(9)
}
```

两次写入分别更新 `first` 和 `second`。赋值复制地址，`set` 写入目标内容。

引用可作为普通参数、返回值、模板字段和列表元素。`const` 固定引用的指向，仍允许通过 `set` 更新目标。`NBTRef<T>` 的读写使用同一个 `T`，普通整数通过 `tryRead` 与 `set` 传入传出。

创建引用时，编译器安排代码计算一次地址参数和索引。地址如果包含选择器，读写时才查找实体。用 `ctx.executor` 创建的地址应在当前回调或它直接调用的函数中使用。需要留到之后再读写时，可以用固定的分数持有者、存储 ID、实体 UUID 或方块位置创建地址。


要区分零分与缺失的分数、在同一地址上运算，或通过字段访问自定义 NBT，请继续阅读[计分板运算与 NBT 视图](../minecraft/projections)。
