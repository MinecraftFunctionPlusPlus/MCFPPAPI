---
lastUpdated: true
---

# 条件与循环

同一段代码可以根据分数显示不同的称号，也可以为列表里的每项奖励执行一次计算。前一种情况用条件选择分支，后一种用循环重复操作。

## if 与 else

`if` 后面的表达式需要得到一个布尔值。结果为 `true` 时，程序执行对应花括号里的语句。条件外面可以加括号。

```mcfpp
@Run
func main() {
    var score = 7
    if score >= 10 {
        print("Gold")
    } else if score >= 5 {
        print("Silver")
    } else {
        print("Bronze")
    }
}
```

程序从上到下判断。`7` 小于 `10`，所以跳过第一段。`7` 大于等于 `5`，于是打印 `Silver`。只有前面所有条件都不成立时，才会执行 `else`。

即使得分为 `12`，也只会打印 `Gold`。同一组 `if … else if … else` 只执行第一个匹配的分支。分开写两个 `if` 时，两个条件会分别判断。

## for 遍历一组值

```mcfpp
@Run
func main() {
    var rewards = [3, 8, 5]
    var total = 0
    for (reward: rewards) {
        total += reward
    }
    print(total)
}
```

`[3, 8, 5]` 是一个[列表](../05nbt/02list)。`for (reward: rewards)` 中，冒号右边是整份列表，左边的 `reward` 每次代表其中一项。

`total` 在循环开始前只初始化一次。三轮累加后，它的值依次变为 `3`、`11`、`16`。`print` 在循环外，所以只打印最终的 `16`。

## while 与 do while

当重复次数取决于某个条件时，`while` 会在每次进入循环体前检查它。`do while` 则先执行一次，再决定是否继续。

```mcfpp
@Run
func main() {
    var count = 0
    while count < 3 {
        print(count)
        count += 1
    }

    do {
        count -= 1
    } while count > 0
}
```

第一段打印 `0`、`1`、`2`。当 `count` 变为 `3` 时，条件变为假，循环结束。第二段把它从 `3` 减回 `0`。如果进入第二段时已经是 `0`，第一次减法仍会执行，结果会是 `-1`。

## 跳过一轮与结束循环

`continue` 跳过当前这一轮余下的语句，`break` 结束整个当前循环。

```mcfpp
@Run
func main() {
    var sum = 0
    for (n: 1..8) {
        if n == 6 { break }
        if n % 2 == 0 { continue }
        sum += n
    }
    print(sum)
}
```

`1..8` 表示从 `1` 到 `8` 的整数范围。`2` 和 `4` 是偶数，跳过累加。遇到 `6` 就退出循环，后面的 `7` 和 `8` 也不会参与计算。因此结果是 `1 + 3 + 5 = 9`。

普通循环在一次函数调用里执行。要让两次操作相隔几个游戏刻，见[跨 tick 调度](../minecraft/displays)。
