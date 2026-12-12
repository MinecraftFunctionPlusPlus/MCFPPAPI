# 展示实体与调度

展示实体可以把物品、方块或文字显示在世界中。实体的位置决定显示的基准点，模型还可以相对这个点移动。**调度**决定下一次更新发生在哪一个游戏刻。

## 物品展示实体的高度变化

下面的 26.3 示例用固定的 UUID 标识同一块石头。第一次调用 `main` 时生成展示实体。以后每次调用都能找到它，重新播放下落动画。

```mcfpp api=mcfpp-reference
@Run
func main() {
    const id = UUID("0-0-0-0-1")
    const display = entityByUUID<ItemDisplay>(id)
    if !display.exists() {
        summon<ItemDisplay>(~ ~ ~, {item: {id: "minecraft:stone", count: 1}, UUID: id})
    } else if !display.checkType<ItemDisplay>() {
        print("Unexpected entity type")
        return
    }

    display.transform.y = 4.0
    tick { frame ->
        display.transform.y = (20 - frame) / 5.0
        return frame < 20
    }
}
```

`entityByUUID<ItemDisplay>` 告诉编译器你预期的实体类型。`exists()` 检查能否找到它，`checkType` 检查已存在的实体种类。`const` 固定引用，仍可通过属性写入实体。`transform.y` 改变模型相对于实体的高度，实体坐标保持原值。

第 0、10、20 帧的高度是 4、2、0。第 20 帧先写入高度，再返回 `false`，所以总共写入 21 帧。按每秒 20 tick 计算，从首帧到末帧经过一秒。[示例 07](../../examples/07-display-animation)用弹跳曲线替换这里的直线。

## 读写显示属性

把以下片段放在上例的 `tick` 前面。模型在 X 轴加宽，`tryRead` 读取当时的高度。实体已经消失时跳过回调。

```mcfpp
display.transform.scale.x = 2.0
display.transform.y.tryRead { height ->
    print(height)
}
```

| 属性 | 用途 |
| --- | --- |
| `transform.x/y/z` · `transform.scale` | 相对平移与缩放。改一个分量保留其余分量，也可以整体赋 `DisplayVector3` |
| `transform.leftRotation` · `rightRotation` | 用 `DisplayQuaternion` 或单个 `x/y/z/w` 分量设置旋转 |
| `interpolationDuration` · `startInterpolation` | 设置变换插值时长后显式写入只写属性 `startInterpolation` 来触发。`teleportDuration` 单独控制实体移动与朝向插值 |
| `billboard` · `brightness` | 朝向模式与亮度覆盖。`brightness = null` 恢复环境光，此时读取不到覆盖值 |
| `viewRange` · `width` · `height` | 显示距离系数与裁剪范围 |
| `shadowRadius` · `shadowStrength` · `glowColorOverride` | 调整阴影和轮廓 RGB。颜色值 `-1` 使用队伍颜色 |

`ItemDisplay` 用 `item` 和 `itemDisplayMode` 选择物品与显示模式。`BlockDisplay` 使用 `blockState`。`TextDisplay` 还可调 `text`、`lineWidth`、`alignment`、`textOpacity`（0 到 255）、`background`（ARGB）、`defaultBackground`、`shadow`、`seeThrough`。使用 `import mcfpp.minecraft.entity:*` 导入[显示枚举](/zh/api/reference/mcfpp.minecraft.entity.types#displaybillboard)。

## 选择调度方法

```mcfpp api=mcfpp-reference
@Run
func timers() {
    loop(10) { frame ->
        /say repeated-every-10-ticks
        return frame < 2
    }
    schedule(20) {
        /say after-20-ticks
    }
}
```

调用 `/function hello:timers`，第 10、20、30 tick 各广播一次循环消息，第 20 tick 还会广播一次延迟消息。

| 方法 | 第一次 | 后续 |
| --- | --- | --- |
| `tick { ... }` · `tick(0)` · `tick(1)` | 下一 tick | 每 tick，返回 `false` 结束 |
| `tick(20)` | 第 20 tick | 每 tick |
| `loop(10)` | 第 10 tick | 每隔 10 tick，间隔必须为正数 |
| `schedule(20)` | 第 20 tick | 仅一次 |
| `schedule(0)` | 立即，在当前上下文中 | 仅一次 |

每次登记创建独立任务，延迟为非负整数。`frame` 从 0 开始，省略形参列表可以用 `it`。登记时局部值成为只读快照。延迟回调在服务器上下文执行，`@s` 在执行时解析，所以应像上例一样保存实体引用。回调中新登记的延迟任务从下一轮开始计时。重新加载数据包会清空任务。
