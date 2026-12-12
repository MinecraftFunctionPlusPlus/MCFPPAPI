# 字面量与类型守卫

::: tip 什么时候需要类型守卫
只需要判断奖励是否存在时，看[可空值](./nullable)就够了。要区分一项奖励究竟是金币还是徽章时，再读本页。
:::

金币有数量 `amount`，徽章有名称 `title`。一个函数可以用 `(Coins | Badge)` 接收这两种记录，这叫**联合类型**。它们共有的 `kind` 字段表明当前是哪一种奖励。

## 判断之后可以访问哪些字段

`isCoins` 返回真假，同时告诉编译器，判断成立时 `item` 一定是 `Coins`。这样的函数叫作**类型守卫**。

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

这里 `"coins"` 写在类型的位置，表示字段只接受这一个字符串。这样的类型叫**字面量类型**。编译器据此判断每条路径上能读哪些字段。

| 代码位置 | 此时确定的类型 | 可以读取的字段 |
| --- | --- | --- |
| 刚进入 `show` | 两种奖励都有可能 | 共有的 `kind` |
| `isCoins(item)` 成立 | `Coins` | `kind`、`amount` |
| 离开 `if` 后 | `Badge`，因为金币分支已经 `return` | `kind`、`title` |

所以第一次调用打印 `12`，第二次打印 `Explorer`。声明 `item is Coins` 时，函数作者要保证判断结果准确。条件取反会交换两条路径，重新给 `item` 赋值后则需要再次判断。

## 在筛选时保留具体类型

同一个 `isCoins` 也可以传给列表的 [`filter`](./collections)。下面的 `main` 沿用前面的两个类型和守卫函数。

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
