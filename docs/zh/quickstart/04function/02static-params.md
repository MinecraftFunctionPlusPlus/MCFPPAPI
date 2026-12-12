---
lastUpdated: true
---

# 通过函数更新数据

普通参数接收实参的副本。要更新调用处的变量，从函数返回新值，再赋给变量。

```mcfpp
func increase(value: int): int {
    return value + 1
}

@Run
func main() {
    var count = 2
    count = increase(count)
    print(count)
}
```

这段代码打印 `3`。如果只调用 `increase(count)`，返回值会被丢弃，`count` 仍是 `2`。

## 把计分板地址传给函数

`ScoreRef` 保存一个计分项和分数持有者。即使把地址复制给参数，参数仍指向同一份游戏数据。下面的函数通过地址写入分数。

```mcfpp
func setStartingPoints(points: ScoreRef) {
    points.set(5)
}

@Run
func main() {
    /scoreboard objectives add quest_points dummy
    setStartingPoints(scoreRef("#total", "quest_points"))
}
```

执行 `main` 后，用 `/scoreboard players get #total quest_points` 查看结果。

读取计分项或更新 NBT 的示例见 [`ScoreRef` 和 `NBTRef<T>`](../02base/06references)。
