# 实体任务池

::: tip 可以稍后阅读
只需延迟执行一次时，直接使用 [`schedule`](./displays) 更容易。等多个实体各有倒计时，还需要逐个查找或取消任务时，再看这里。
:::

给每个参加活动的实体设置独立倒计时。每次登记都会创建一项任务，同一实体可以同时有多项任务。任务结束时回收槽位，实体继续留在世界中。支持 Minecraft Java **26.2 和 26.3**。

## 让附近的僵尸在 20 tick 后获得标签

在 `hello` 工程里替换 `main.mcfpp`。这里把池的载体放在主世界 `0 300 0`，请在保持加载的区块内选择绝对坐标。`Zombie` 是目标[实体模板](./entity-templates)，`Timer` 是每项任务独有的普通数据。

```mcfpp api=mcfpp-reference
import mcfpp.minecraft.entity:*

const timers = entityPool<Zombie, Timer>("hello:timers")

data Timer {
    var left: int
}

@Load
func setup() {
    timers.init({ id: "minecraft:overworld" }, 0 300 0)
}

@Run
func main() {
    @s.withEntityCtx { ctx ->
        var result = timers.add(ctx, { left: 20 })
        var handle = result.handle ?: return
        timers.withEntry(handle) { entry ->
            print(entry.state.left)
        }
    }
}

@Tick
func advance() {
    timers.forEach { entry ->
        entry.state.left -= 1
        if entry.state.left > 0 { return }
        entry.withTarget { zombie ->
            zombie.addTag("hello.ready")
        }
        entry.remove()
    }
}
```

在载体附近执行 `/reload`。确保十格内有僵尸，再执行以下游戏命令。外层 `execute as` 逐一选中僵尸，函数中的 `@s` 就是本次要登记的实体。

```mcfunction
execute as @e[type=minecraft:zombie,distance=..10] run function hello:main
```

每项登记成功的任务先打印 `20`。等 20 个游戏刻后，执行 `/tag @e[type=minecraft:zombie,distance=..10] list` 查看仍在附近的目标，应包含 `hello.ready`。没有输出时先检查载体区块和选择器。

## 登记、查找与取消

- `entityPool<T, S>(id)` 的 ID 必须在编译时已知。它决定载体 UUID 和计分项名称。`init` 创建或重开池。
- `add` 接收 `EntityRef<T>` 或当前 `EntityContext`。失败时 `result.handle` 缺失。保存 `PoolHandle` 后可以用 `withEntry(handle)` 更新任务，或用 `remove(handle)` 取消。
- 句柄标识槽位。回收后槽位可立即复用，旧句柄会指向新任务。取消后丢弃保存的句柄。
- 每次 `forEach` 都先激活暂存任务。回调里新增的任务下一轮才参与，即使下一轮在同一 tick 开始。`return` 结束当前回调。

## 查询目标是否仍可用

在上例的 `forEach` 开头插入下面这段，即可在目标不可用时提前结束任务。

```mcfpp api=mcfpp-reference
var answer = entry.queryTarget { zombie -> 1 }
if answer.value == null {
    entry.remove()
    return
}
```

`queryTarget` 把回调返回值放进 `value`，目标不可用时省略该字段。`withTarget` 直接返回是否执行。两者都切换执行者并继承调用处的位置。回调参数只能同步使用。跨 tick 保存句柄或普通值快照。

`entry.state.left -= 1` 直接更新槽位的分数。固定路径的整数字段存在计分板上，可选整数缺失时没有对应分数，动态集合等数据存在 NBT 中。读取整个 `entry.state` 得到快照。参见[完整工程](https://github.com/MinecraftFunctionPlusPlus/MCFPP/tree/v0.2.0/examples/stdlib/guard-ai)。
