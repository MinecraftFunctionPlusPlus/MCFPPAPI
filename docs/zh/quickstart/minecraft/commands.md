# 标准库命令与资源 ID

`mcfpp.minecraft.std` 提供原版命令对应的函数。可以在同一入口里使用 `/` 命令、普通函数和有返回值的命令。先用一次广播检查入口。

```mcfpp api=mcfpp-reference
import mcfpp.minecraft.std:*

@Run
func main() {
    var sent = say("Round started")
    if sent.success {
        /tellraw @a {"text":"Ready","color":"green"}
    }
}
```

先广播 `Round started`，成功后向玩家发送绿色 `Ready`。`CommandResult.success` 表示命令是否成功，`result` 的整数含义随命令变化。先查[函数返回类型](/zh/api/reference/mcfpp.minecraft.std)，返回 `void` 时直接作为语句使用。

## 给在线玩家发物品

```mcfpp api=mcfpp-reference
import mcfpp.minecraft.std:give
import mcfpp.minecraft.resource:Item

@Run
func main() {
    var prize: Item = { id: "minecraft:apple" }
    var issued = give(@a, prize, 2)
    if issued.success {
        print(issued.result)
    }
}
```

用一位在线玩家测试，检查背包中是否多了两个苹果。`Item` 来自资源命名空间。`mcfpp.minecraft.entity:Item` 是掉落物实体模板，若工程也使用它，可用[导入别名](../03namespace/01namespace)区分。给普通字符串形参加 [`@Resource`](../01project/06vanilla-resources) 可以获得对应种类的 ID 提示。

## 按用途查找函数

| 任务 | 入口 | 先准备 |
| --- | --- | --- |
| 位置与生成 | `tp` · `summon` · `spreadplayers` | [目标与位置](./entities) |
| 区域操作 | `clone` · `fillKeep` · `fillOutline` · `fillReplace` | [`Area`](/zh/api/reference/mcfpp.minecraft.types) · [`BlockState`](/zh/api/reference/mcfpp.minecraft.other.types) |
| 物品与掉落 | `give` · `itemReplace` · `lootGive` · `lootSpawn` | [`Item` · `LootTable`](/zh/api/reference/mcfpp.minecraft.resource.types) |
| 消息与标题 | `say` · `tellraw` · `titleTitle` · `titleTimes` | [文本组件](/zh/api/stdlib/text) |
| 粒子与声音 | `particle` · `playsound` · `stopSound` | [资源类型](/zh/api/reference/mcfpp.minecraft.resource.types) |
| 分数、队伍与规则 | `Scoreboard` · `GameRules` | [游戏 API](/zh/api/stdlib/game) |

签名中的 `p0`、`p1` 等按顺序表示实参位置。先用名称查找重载，再根据类型和参数个数选择一行。例如 `give` 的第三个参数是数量，省略时使用只接收目标和物品的重载。命令尚无包装函数时可用[原生命令与插值](../02base/05original-command)。
