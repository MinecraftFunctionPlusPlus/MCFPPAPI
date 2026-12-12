---
lastUpdated: true
---

# 实体与执行上下文

同一条命令由谁执行、在哪里执行，会直接影响结果。比如 `/give @s minecraft:stone 1` 取决于执行者是谁，`/setblock ~ ~-1 ~ minecraft:gold_block` 取决于执行位置。这些随调用而来的信息叫作**执行上下文**。

## 选择目标

选择器 `@a` 表示所有玩家，`@s` 表示当前执行者。也可以用玩家名称或 UUID 指定某个实体。要生成实体并记录它自己的数据，见[实体模板](./entity-templates)。

```mcfpp api=mcfpp-reference
@Run
func main() {
    var players = @a
    var alex = entityByName("Alex")
    var known = entityByUUID("0-0-0-0-1")
    tp(players, 0 80 0)
}
```

这里 `tp` 使用 `players`，所以会把所有玩家传送到 `0 80 0`。`alex` 和 `known` 展示另外两种指定方式，分别使用玩家名称和五段十六进制的 UUID。程序在使用目标时才查找实体。

下面两种方法都对选中的每个目标调用一次[回调](../04function/05lambda)。它们的区别在于改变了哪一部分上下文。

## 在每个目标的位置执行

`withPosCtx` 在每个目标的位置调用一次回调。命令使用目标的位置、朝向和维度，`@s` 仍指向原来的执行者。

```mcfpp api=mcfpp-reference
@Run
func main() {
    @a.withPosCtx { ctx ->
        /particle minecraft:flame ~ ~1 ~ 0 0 0 0 1
    }
}
```

这个函数在每位玩家头顶生成粒子。

## 以每个目标的身份执行

`withEntityCtx` 切换执行者。位置沿用调用处的位置。

```mcfpp api=mcfpp-reference
@Run
func main() {
    @a.withEntityCtx { ctx ->
        /say Hello
    }
}
```

需要同时使用目标的身份和位置时，用 `targets.forEachAt { ctx -> ... }`。回调里的 `@s` 就是当前遍历的实体。[工程 06](../../examples/06-entities-context) 会给两个实体各加一次访问标签。

## 遍历实体关系

`onPassengers` 获取直接乘客。其他关系包括 `onVehicle`、`onOrigin`、`onOwner`、`onController`、`onLeasher`、`onTarget` 和 `onAttacker`。这些关系需要 Minecraft 1.19.4 或更新版本。

```mcfpp api=mcfpp-reference
@Run
func main() {
    @s.withPosCtx { origin ->
        origin.onPassengers { passenger ->
            tp(passenger.executor, origin.pos)
        }
    }
}
```

在游戏中以一个有乘客的实体运行这个函数。它会把直接乘客传送到 `origin.pos`。位置值包含维度，`tp` 会一并使用。

`ctx.executor` 指向这次回调的实体。`ctx.pos` 保存这次回调的位置和维度。继续在回调中遍历其他实体时，可以通过外层的 `ctx` 找到原来的目标。

## 运行需要执行者的函数

假设工程命名空间为 `demo`：

```mcfunction
execute as @a at @s run function demo:main
```

它让每位玩家成为执行者，并在各自位置调用 `main`。更多原生上下文写法见[原生命令](../02base/05original-command)。

## 声明函数需要的位置上下文

```mcfpp api=mcfpp-reference
import mcfpp.lang:*

context(ctx: PosContext)
func atCheckpoint() {
    /say checkpoint
}

@Run
func main() {
    withPosCtx(~ ~1 ~) { space -> atCheckpoint() }
}
```

`context(ctx: PosContext)` 是调用要求。`withPosCtx` 的同步回调提供 `space`，在其中调用 `atCheckpoint()` 时，编译器会匹配最近作用域内兼容的位置上下文。若有多个候选，可写 `atCheckpoint(ctx = space)` 指定。只要求 `PosContext` 的函数可以读取 `ctx.pos` 和 `ctx.dimension`。要读取 `ctx.executor`，在签名中要求 `EntityContext` 或 `EntityExecutionContext`。
