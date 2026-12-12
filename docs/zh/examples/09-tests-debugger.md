# 09 · 在递归调用中观察局部变量

递归函数每次调用自己时，都会得到一份独立的局部变量。调试器把一次调用的参数和局部变量放在一起显示，这就是一个**调用帧**。

```mcfpp
func recurse(depth: int): int {
    var saved = depth
    if (depth > 0) { return recurse(depth - 1) + saved }
    return saved
}
```

`recurse(3)` 先把 `3` 存在自己的 `saved` 里，再调用 `recurse(2)`。内层的 `saved` 等于 `2`，外层的仍是 `3`。最深一层返回 `0` 后，每层加上自己保存的值，得到 `0 + 1 + 2 + 3 = 6`。

## 调用前后的变量

```mcfpp
@Run
func main() {
    var count = 1
    count = increment(count)
    var payload = {values: [2, 9]} as Payload
    var decimal: float = 1.5
    decimal += 0.5
    var result = recurse(3)
    while (count < 4) { count += 1 }
    print(count)
    print(result)
    print(payload.values[1])
}
```

在 IDEA 的 **Debug** 模式中，`var result = recurse(3)` 这一行适合设置断点。此时 Watches 中的 `payload.values[1]` 已经是 `9`。单步进入函数后，切换调用帧可以看到各层的 `depth` 和 `saved`。

回到 `main` 后，循环让 `count` 增至 `4`。三行输出依次为计数 `4`、递归结果 `6` 和列表的第二项 `9`。

## 测试报告里的跳过项

`@BeforeEach` 写入初始分数，`@AfterEach` 清理它。工程中的两个测试通过，`pendingFeature` 带有 `@Disabled`，在报告中显示为跳过。

游戏入口为 `/function showcase.debugger:main`。

[完整源码](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/09-tests-debugger/src/main/mcfpp/main.mcfpp) · [测试](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/09-tests-debugger/src/test/mcfpp/lifecycle_test.mcfpp)
