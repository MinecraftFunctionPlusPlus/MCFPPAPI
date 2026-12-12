# 计分板运算与 NBT 视图

::: tip 可以稍后阅读
[地址引用](../02base/06references)一页介绍了读取和写回单个值的方式。本页适合需要在两个分数之间运算，或经常读取同一组 NBT 字段的场景。
:::

地址记录数据存在哪里。写 `var saved = current` 时，两个变量指向同一个位置。写 `saved.set(3)` 时，改变的是这个位置里保存的值。

## 给奖励设置上限

```mcfpp api=mcfpp-reference
@Run
func main() {
    /scoreboard objectives add demo_points dummy
    const total = scoreRef("#total", "demo_points")
    const bonus = scoreRef("#bonus", "demo_points")
    total.set(15)
    bonus.set(8)
    total += bonus
    total.min(20)
    total.tryRead { n -> print(n) }
    bonus.set(0)
    var found = bonus.tryRead { n -> print(n) }
    if found { print("present") }
}
```

首次执行依次打印 `20`、`0`、`present`。把 `bonus.set(0)` 换成 `/scoreboard players reset #bonus demo_points` 后，回调和最后的消息都会跳过。分数表达式中缺失的分数或实体按 0 求值，需要保留这个区别时使用 `tryRead`。

| 更新目标分数 | 等效方法或效果 |
| --- | --- |
| `a += b` · `a -= b` | `a.add(b)` · `a.subtract(b)` |
| `a *= b` · `a /= b` · `a %= b` | `multiply` · `divide` · `modulo` |
| `a.increase()` · `a.decrease(3)` | 默认加一、减三 |
| `a.min(20)` · `a.max(0)` | 上限 20、下限 0 |
| `a.set(b)` · `a.swap(b)` | 复制分数、交换两处的分数 |

普通 `a + b` 返回 `int`，比较返回 `bool`。复合赋值直接更新左侧，右侧可以是 `int` 或 `ScoreRef`。除法向下取整，除数为零会使命令失败。

## 从根节点选择字段

```mcfpp api=mcfpp-reference
import mcfpp.minecraft.resource:Storage

data Stats {
    var wins: int
    var `best.time`: int
}

@Run
func main() {
    /data modify storage demo:game player set value {wins:2,"best.time":50}
    var root = Storage("demo:game").dat<nbt>()
    var player = root.path<Stats>("player")
    var stats = player.view<Stats>()
    stats.wins = 3
    stats.`best.time`.set(42)
    var backup = nbtStorageRef<Stats>("demo:game", "backup")
    backup.copyFrom(player)
    player.remove()
    backup.tryRead { saved -> print(saved.wins) }
}
```

用 `/data get storage demo:game` 检查。`backup` 应含 `wins:3` 和键名为 `best.time` 的整数 `42`，`player` 已删除。`copyFrom` 复制内容，若来源缺失则保留目标。写整个复合节点会替换其内容，只改一项时直接写子字段。

- `dat<S>()` 选择根视图。`view<S>()` 在当前节点选择布局。`path<T>(p)` 在当前地址后追加路径并返回 `NBTRef<T>`。`view<nbt>()` 可切回原始视图。
- 实体字段名区分大小写。`target.dat().Air` 是 `NBTRef<short>`。`blockAt("minecraft:overworld", 0 64 0).dat<nbt>()` 选择方块根节点，绝对坐标向下取整。
- 下标、路径和目标参数在创建引用时计算一次。列表移动后引用仍访问同一下标。外部 NBT 必须符合指定布局，`tryRead` 只报告读操作是否成功。来自 `ctx.executor` 或 `ctx.block` 的借用地址限本次同步回调内使用。
