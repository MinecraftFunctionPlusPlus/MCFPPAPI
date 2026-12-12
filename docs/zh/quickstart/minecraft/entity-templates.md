# 实体模板

用 `entity` 定义一类可以生成的实体。例如，为方块展示实体加一个计数，让每个展示实体记录自己的剩余次数。

## 定义和生成

```mcfpp api=mcfpp-lang,mcfpp-stdlib symbols=mcfpp.lang:nbt.merge,mcfpp.lang:print
import mcfpp.minecraft.entity:*

func stoneData(n: nbt): nbt {
    var defaults: nbt = {block_state: {Name: "minecraft:stone"}}
    return defaults.merge(n)
}

entity StoneDisplay: BlockDisplay {
    var initialCount: int = 10
    entity var count: int = initialCount

    constructor(n: nbt): BlockDisplay(stoneData(n))

    entity func consume() {
        this.count -= 1
    }
}

@Run
func main() {
    var template = StoneDisplay({data: {example: 1}})
    template.initialCount = 20
    var first = template.summon({})
    var second = template.summon({block_state: {Name: "minecraft:granite"}})
    first.consume()
    print(first.count)
    print(second.count)
}
```

用 Minecraft 26.3 构建并运行 `main`。你会看到一个石头展示实体和一个花岗岩展示实体。两次 `print` 分别输出 `19` 和 `20`。

`StoneDisplay(...)` 构造模板，把 `stoneData(n)` 生成的 NBT 交给父模板。接着把 `initialCount` 改为 `20`。每次 `summon` 都用当时的 `initialCount` 初始化新实体的 `count`。`first.consume()` 只修改第一个实体。

## 在哪里访问成员

| 声明 | 从哪里访问 | 用途 |
| --- | --- | --- |
| `var`、`const` | 模板，如 `template.initialCount` | 保存生成时使用的配置 |
| `func` | 模板，如 `template.summon({})` | 准备配置或生成实体 |
| `entity var`、`entity const` | 实体引用，如 `first.count` | 在实体的 `data` NBT 中保存数据 |
| `entity func` | 实体引用，如 `first.consume()` | 以这个实体为执行者运行方法 |

在 `entity func` 里，`this` 是实体引用。执行者变为该实体，位置、朝向和维度沿用调用处。需要到实体所在位置执行时，使用[实体与执行上下文](./entities)中的方法。实体模板继承一个父模板。能否召唤取决于实体种类，例如 `Player` 不能通过召唤创建。

## 设置默认 NBT

`stoneData` 把传入的 NBT 合并到默认配置里。遇到同名字段时，`merge` 使用右侧的值。两侧都是 NBT 对象时，`merge` 继续合并其中的字段。

`summon({})` 使用模板保存的配置。需要为单次生成调整配置时，把 NBT 直接传给 `summon`，例如上面的花岗岩。它先复制生成配置，再初始化实体字段，最后合并传入的 NBT。需要额外的生成步骤时，可以写一个普通模板方法，在其中调用 `this.summon(...)`。

## 保存和找回引用

`summon` 返回 `EntityRef<StoneDisplay>`。引用保存实体的 UUID。传给函数、赋给另一个变量或捕获到[调度回调](./displays)中时，仍指向同一个实体。用 `exists()` 查询实体是否存在。已知 UUID 时，用 `entityByUUID<StoneDisplay>(id)` 取得引用，再用 `checkType<StoneDisplay>()` 检查实际类型。
