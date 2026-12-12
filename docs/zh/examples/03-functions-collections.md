# 03 · 用集合回调结算奖励

只有偶数分数能兑换奖励，每分可以换 5 枚金币。`rewardTotal` 先筛选分数，再换算金币，最后把金币相加。`filter`、`map` 和 `fold` 后面花括号里的代码叫作[回调](../quickstart/advanced/collections)，它告诉列表如何处理元素。

```mcfpp
func rewardTotal(values: list<int>): int {
    var multiplier = 5
    var rewards = values.filter { it % 2 == 0 }.map { it * multiplier }
    return rewards.fold(0) { total, value -> total + value }
}
```

## 从一组分数到一个总数

`main` 传入 `[1, 2]`。前两个回调中的 `it` 指正在处理的元素。

| 操作 | 计算过程 | 结果 |
| --- | --- | --- |
| `filter` | 只有 `2` 除以 2 的余数为零 | `[2]` |
| `map` | 读取外层的 `multiplier`，把 `2` 乘以 `5` | `[10]` |
| `fold` | `total` 初值为 `0`，加上当前的 `value` | `10` |

这就是测试 `filteredRewards` 检查的结果。如果输入为 `[1, 3]`，没有分数通过筛选，`fold` 的回调一次也不会执行，结果就是初值 `0`。

另一个测试 `doubledTotal` 把两个元素都翻倍，得到 `[2, 4]`，所以总和是 `6`。

## 字符串的编译期处理

`main` 的最后一行输出 `mcfpp`。源码中的 `const label = "  MCFPP  ".trim().lowercase()` 先去掉两端空白，再把 ASCII 大写字母转成小写。这两个方法要求输入在编译期已知。需要处理运行时字符串时，`length()`、`substring` 和相等比较也可用于动态值。

## 运行入口与源码

游戏入口为 `/function showcase.collections:main`。

[完整源码](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/03-functions-collections/src/main/mcfpp/main.mcfpp) · [测试](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/03-functions-collections/src/test/mcfpp/collections_test.mcfpp)
