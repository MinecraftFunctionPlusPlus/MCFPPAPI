# 文件顺序、初始化与入口

入口决定一段代码什么时候开始运行。玩家手动调用的函数用 `@Run` 标记。如果代码要在世界加载时自动运行，或需要持续更新，就会用到另外两种入口。

## 一个计时器的三个入口

计时器需要初始化、计数和查询。初始化只在数据包加载时发生，计数在每个游戏刻（tick）发生，查询则只在有人调用时发生。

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

- `@Load` 标记的 `setup` 创建记分项 `clock_demo`，把计数 `#time` 设为零。`/reload` 会再次运行它，所以这个计时器会归零。
- `@Tick` 标记的 `advance` 每个游戏刻给计数加一。即使没人查询，计数也会增长。
- `@Run` 标记的 `main` 在执行 `/function hello:main` 时显示 `Ready` 并查询当前计数。

## 顶层语句

例子中的 `var message = "Ready"` 写在所有函数外，因此是**顶层语句**。它随数据包加载而执行。函数里的语句则在函数被调用时执行。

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
