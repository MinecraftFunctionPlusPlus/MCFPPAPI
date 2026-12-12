---
lastUpdated: true
---

# 原生命令与插值

MCFPP 可以把熟悉的 Minecraft 命令和普通语句写在同一个函数里。行首的 `/` 告诉编译器这一行是原版命令。

```mcfpp
@Run
func main() {
    /say Hello from MCFPP
    /give @s minecraft:stone 1
}
```

玩家调用这个函数时，第一行广播 `Hello from MCFPP`，第二行给这名玩家一块石头。`@s` 指的是命令执行者。由其他来源调用时，执行者取决于[调用时的上下文](../minecraft/entities)。

每条原生命令占一行。命令中的引号、JSON 和 NBT 沿用 Minecraft 的写法。

## 将值放入命令

当命令的一部分来自变量时，可以用 `${表达式}` 把它放到对应位置。这种写法叫**插值**。

```mcfpp
@Run
func main() {
    const block = "minecraft:gold_block"
    /setblock ~ ~-1 ~ ${block}
}
```

`block` 的值在编译时已经确定，生成的命令是 `setblock ~ ~-1 ~ minecraft:gold_block`。`~ ~-1 ~` 表示执行位置下方一格，所以在玩家所在位置执行时会把脚下的方块换成金块。

::: details 插值与 Minecraft 函数宏
对于编译时已知的值，编译器可以直接写出命令。需要到运行时才知道的值，有时会借助 Minecraft 函数宏填入命令。具体支持情况取决于游戏版本和命令接口。需要类型检查或命令返回值时，可以使用[标准库命令](../minecraft/commands)。
:::

## 通过函数复用命令

多个地方需要发出同一条消息时，可以把命令放在函数里。这里每调用一次 `announce()`，游戏就广播一次 `Ready`。

```mcfpp
func announce() {
    /say Ready
}

@Run
func main() {
    announce()
}
```

## 斜杠与除法

换行时，除号留在上一行末尾，下一行就可以继续写除数。例如下面的表达式得到 `4`。

```mcfpp
@Run
func main() {
    var count = 12 /
        3
    print(count)
}
```

## 连续写多条命令

在 `/{` 和独占一行的 `}` 之间，可以在每行直接写一条 Minecraft 命令，省略行首 `/`。`${points}` 在命令中读取外层 MCFPP 变量。

```mcfpp
@Run
func main() {
    var points = 25
    /{
        scoreboard objectives add showcase_text dummy
        scoreboard players set #points showcase_text ${points}
        execute if score #points showcase_text matches 25 run say text-command-demo
    }
}
```

运行后，`#points` 在 `showcase_text` 计分板上取值 `25`，聊天中出现 `text-command-demo`。[查看示例 04](/zh/examples/04-text-commands)
