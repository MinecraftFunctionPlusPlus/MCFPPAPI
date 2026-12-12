---
lastUpdated: true
---

# 字段继承

`Marker: Position, Named` 合并两个父模板的字段。`Marker` 的值直接包含 `x`、`y`、`name` 和本地的 `active`，访问时不用先取一个父对象。

```mcfpp
data Position { var x: int; var y: int }
data Named { var name: string }
data Marker: Position, Named {
    var active: bool
    new(x: int, y: int, name: string) {
        return { x, y, name, active: true }
    }
}

func label(value: { name: string }): string { return value.name }

@Run
func main() {
    var marker = Marker.new(3, 4, "spawn")
    print(label(marker))
}
```

`label` 只需要一个字符串字段 `name`。传入 `Marker` 后，函数打印 `spawn`。这种匹配方式也适用于赋值和返回值，详见[结构类型](../advanced/structural-types)。

## 处理同名字段

多个父模板声明同名字段时，子模板只保留一个字段。这个字段必须满足每个父模板的类型。例如，一边要求 `id: int`，另一边要求 `id: string`，就无法构造同时满足两者的值。

## 在工厂中复用父模板

子模板的 `new` 返回完整的值，其中也要包含必需的父字段。上例直接给出 `x`、`y` 和 `name`。如果父模板提供的工厂已经算好了这些字段，可以在子工厂中调用它。例如，为 `Position` 添加 `new(x: int, y: int) { return { x, y } }` 后，可以把 `Marker` 的工厂改成下面这样。

```mcfpp
new(x: int, y: int, name: string) {
    var position = Position.new(x, y)
    return { x: position.x, y: position.y, name, active: true }
}
```

可以把多个模板共用的操作写成普通函数。让参数列出操作需要的字段，例如上面的 `label`。要定义可生成的 Minecraft 实体，见[实体模板](../minecraft/entity-templates)。
