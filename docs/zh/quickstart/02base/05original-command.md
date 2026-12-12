---
lastUpdated: true
---

# 原生命令与插值

在一行的开头写 `/`，可以直接插入 Minecraft 命令。

```mcfpp
@Run
func main() {
    /say Hello from MCFPP
    /give @s minecraft:stone 1
}
```

每条原生命令占一行。命令中的引号、JSON 和 NBT 按 Minecraft 命令的内容书写。

## 将值放入命令

`${expression}` 将表达式的结果放到命令中。下面的例子将脚下的方块改成金块：

```mcfpp
@Run
func main() {
    const block = "minecraft:gold_block"
    /setblock ~ ~-1 ~ ${block}
}
```

这种操作 ***不等于*** 宏命令。编译器会根据表达式的结果是否为常量，来自动判断是直接内联还是使用宏。

## 通过函数复用命令

把固定命令放入普通函数，可以在多个位置重复调用：

```mcfpp
func announce() {
    /say Ready
}

@Run
func main() {
    announce()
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
