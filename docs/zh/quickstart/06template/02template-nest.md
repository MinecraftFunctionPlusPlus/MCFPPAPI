---
lastUpdated: true
---

# 嵌套数据模板

一个字段可以使用另一个数据模板作为类型。这样可以把相关数据放在一起。

```mcfpp
data Position {
    var x: int
    var z: int

    new(x: int, z: int) {
        return { x, z }
    }
}

data Checkpoint {
    var name: string
    var position: Position

    new(name: string, position: Position) {
        return { name, position }
    }
}

@Run
func main() {
    var checkpoint = Checkpoint("Spawn", Position(10, 20))
    print(checkpoint.position.x)
}
```

`Checkpoint` 将名称与位置组成一个值。`checkpoint.position.x` 先访问 `position`，再访问 `x`。

内层 `Position(10, 20)` 先产生完整的位置值，外层工厂将它与名称一起返回。

## 修改内层字段

沿着同一条路径写入新值。例如，把第一段代码中的 `main` 改成下面这样。

```mcfpp
@Run
func main() {
    var spawn = Checkpoint("Spawn", Position(10, 20))
    var exit = spawn
    exit.position.x = 30
    print(spawn.position.x)
    print(exit.position.x)
}
```

数据模板按值复制，内层字段也随外层对象一起复制。这里依次打印 `10` 和 `30`。

如果函数只读取横坐标，参数可以写成 `p: { x: int }`。`Position` 有整数字段 `x`，可以直接传入。见[结构类型](../advanced/structural-types)。
