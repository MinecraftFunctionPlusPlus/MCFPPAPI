# 02 · 给坐标加上名字

`Position` 声明 `x`、`y`，`Named` 声明 `name`。`Marker` 的工厂一次返回三个父字段和自己的 `active`。`{ x, y, name }` 中的每个简写都读取同名局部变量。`total()` 在实例上执行，可以用 `this` 读坐标。

```mcfpp
data Marker: Position, Named {
    var active: bool
    new(x: int, y: int, name: string) {
        return { x, y, name, active: true }
    }
    func total(): int { return this.x + this.y }
}
```

## 输出中两个 7 的含义

`Marker.new(3, 4, "spawn")` 创建了一个带名称的坐标。`label` 只要求参数具有 `name: string` 字段，所以它可以读取并返回 `spawn`。

| `main` 的输出 | 值的来源 |
| --- | --- |
| `spawn` | 标记的名字 |
| `7` | 两个坐标相加，`3 + 4` 的结果放进 `Box<int>` |
| `7` | 省略了 `amount`，`?: 7` 提供默认值 |
| `0` | 明确传入了 `0`，所以保留这个值 |

最后两行说明了[可空值](../quickstart/advanced/nullable)中缺少字段和字段值为零的区别。

游戏入口为 `/function showcase.models:main`。

[完整源码](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/02-data-models/src/main/mcfpp/main.mcfpp) · [测试](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/02-data-models/src/test/mcfpp/models_test.mcfpp)
