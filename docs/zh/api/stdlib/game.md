# 计分板、队伍与游戏时间

这些示例使用 `mcfpp.minecraft:*`。每次选一段代码放进工程，用 Minecraft 26.3 构建数据包，再在游戏中调用对应函数。

## 在侧栏显示积分

```mcfpp api=mcfpp-lang,mcfpp-stdlib
import mcfpp.minecraft:*

@Run
func main() {
    Scoreboard.addObjective("demo_points")
    Scoreboard.setDisplay("sidebar", "demo_points")
    scoreRef("#total", "demo_points").set(25)
}

func cleanup() {
    Scoreboard.removeObjective("demo_points")
}
```

`addObjective` 创建计分项。只传名称时用 `dummy` 准则，分数由项目自行设置。`setDisplay` 把它放到侧栏。`scoreRef` 找到 `#total` 的分数，`set` 把它设为 `25`。用 `clearDisplay("sidebar")` 清空侧栏，用 `removeObjective` 删除计分项和其中的分数。

读取分数和处理分数缺失的方法见[读取分数、NBT 与命令结果](../../quickstart/minecraft/read-results)。

## 让玩家加入队伍

```mcfpp api=mcfpp-lang,mcfpp-stdlib
import mcfpp.minecraft:*
import mcfpp.lang:*

@Run
func main() {
    var builders = Team("builders", Text.of("Builders"))
    builders.register()
    @a.joinTeam(builders)
}
```

`Team` 保存队伍的名称和显示名称。`register()` 在世界中创建队伍，`joinTeam` 把在线玩家加入队伍。用 `@a.leaveTeam()` 让在线玩家退出各自的队伍。用 `builders.clear()` 移出队伍的所有成员，用 `builders.unregister()` 删除队伍。

这些操作对应原生命令。需要检查是否执行成功时，读取返回值的 `success` 字段。

## 延迟执行并掷骰子

```mcfpp api=mcfpp-lang,mcfpp-stdlib
import mcfpp.minecraft:*

@Run
func main() {
    var delay = Time.second(2) as int
    schedule(delay) {
        print("Ready")
    }
    print(Random.rand(1..6))
}
```

`Time.second(2)` 转为 `40` 游戏刻。`schedule` 在 40 刻后输出 `Ready`。`Random.rand(1..6)` 立即取 `1` 到 `6` 的一个随机整数，两端都能取到。改用 `Random.roll(1..6)` 时，游戏还会在聊天栏公布结果。`Random` 的这些方法需要 Minecraft 1.20.2 或更新版本。
