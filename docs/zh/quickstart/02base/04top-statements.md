# 文件顺序、初始化与入口

先判断代码的执行时机。`/reload` 会重新运行加载逻辑。每 tick 的逻辑会持续执行。手动入口由玩家、命令方块或另一个函数调用。

```mcfpp
namespace hello

var message = "Ready"

@Load
func setup() {
    /scoreboard objectives add clock_demo dummy
    /scoreboard players set #time clock_demo 0
}

@Tick
func advance() {
    /scoreboard players add #time clock_demo 1
}

@Run
func main() {
    print(message)
    /scoreboard players get #time clock_demo
}
```

安装包后执行 `/reload`，再执行两次 `/function hello:main`。每次显示 `Ready`。用 `/scoreboard players get #time clock_demo` 查看两次之间增长的计数。再次加载时 `setup` 会把计数归零。要跨重载保留进度，避免在每次加载时重新写入初值。

| 位置或注解 | 执行时机 |
| --- | --- |
| 顶层语句 | 编译器放入加载流程。适合同文件共享变量的初始化 |
| `@Load` | 通过 `minecraft:load` 调用具名函数 |
| `@Tick` | 通过 `minecraft:tick` 每个游戏刻调用 |
| `@Run` | 保留手动入口。仅声明 `func main()` 并不能让它自动成为入口 |
| `@Test` | 在[源码测试](../01project/07source-tests)中被发现和执行 |

## 一个文件的顺序

按 `namespace`、`import`、`typealias`、顶层语句、函数或模板声明的顺序书写。各部分都可省略。顶层语句可以调用后面声明的函数。语句用换行分开，同一行的两条语句用分号隔开。

```mcfpp
namespace hello
import mcfpp.lang:*
typealias int as Points

var initial: Points = 3
announce(initial)

func announce(value: Points) {
    print(value)
}
```

`announce` 由加载逻辑调用，打印 `3`。链接器从入口和原版资源引用出发保留所需函数。面向原版进度、标签或 `schedule` 的稳定 ID 可用 [`entrypoints`](../01project/06vanilla-resources)。短期任务可用 [`tick`、`loop` 和 `schedule`](../minecraft/displays)。
