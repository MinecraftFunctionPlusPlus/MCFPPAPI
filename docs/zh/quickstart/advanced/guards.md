# 字面量类型、联合与类型守卫

在 Minecraft 26.3 工程中用 `mcfpp build` 构建。每个带 `main` 的例子单独运行。遇到输出缺失时，参见[排查运行结果](../01project/05troubleshooting#run-info)。

同一个列表可以保存几种奖励。用固定的 `kind` 标记每种记录，分支中就可以按各自的结构读取。

## 让函数说明一次判断

```mcfpp
data Coins { var kind: "coins"; var amount: int }
data Badge { var kind: "badge"; var title: string }

func isCoins(item: (Coins | Badge)): item is Coins {
    return item.kind == "coins"
}

func show(item: (Coins | Badge)) {
    if isCoins(item) {
        print(item.amount)
        return
    }
    print(item.title)
}

@Run
func main() {
    var first: Coins = { kind: "coins", amount: 12 }
    var second: Badge = { kind: "badge", title: "Explorer" }
    show(first)
    show(second)
}
```

输出 `12` 和 `Explorer`。`"coins"` 写在类型位置，表示字段只接受这一个字符串。`(Coins | Badge)` 接受两种记录。判断前两种记录都保证有 `kind`，只有 `Coins` 保证有 `amount`。

`item is Coins` 指向普通参数 `item`。函数体返回 `bool`，由作者保证判定准确。直接在条件中调用时，成立分支按 `Coins` 读取，另一分支排除 `Coins`。`return` 结束了第一条路径，所以最后可以读 `title`。取反会交换两条路径，重新赋值会使旧结论失效。

## 在筛选时保留具体类型

保留上面的类型和 `isCoins`，用下列入口替换 `main`。

```mcfpp api=mcfpp-reference
@Run
func main() {
    var a: Coins = { kind: "coins", amount: 12 }
    var b: Badge = { kind: "badge", title: "Explorer" }
    var rewards: list<(Coins | Badge)> = [a, b]
    var payouts: list<Coins> = rewards.filter(isCoins)
    print(payouts[0].amount)
}
```

`payouts` 只含第一条记录。也可以写 `rewards.filter { it.kind == "coins" }`。当单个比较足以判断所有分支时，编译器可以推断类型守卫。一般的布尔条件只负责筛选，结果仍使用原元素类型。

## 选择字段约束

- `var level: (1 | 2) = 1` 可以再赋 `2`，计算 `level + 10` 得到普通 `int`。`const` 保留字面量类型，`var level = 1` 推断为 `int`。
- `(int | string)` 可以比较、打印或编码到 NBT。先确定分支再做算术。写联合的共有字段时，新值要满足每个候选的限制。
- `(A & B)` 同时要求两组字段。必需字段有互斥约束时没有可用的值。详见[结构类型](./structural-types)。枚举成员也可用作[字面量类型](./enums)。
