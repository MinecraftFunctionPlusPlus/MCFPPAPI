# 可空变量、参数与字段

在 Minecraft 26.3 工程中用 `mcfpp build` 构建。每个带 `main` 的例子单独运行。遇到输出缺失时，参见[排查运行结果](../01project/05troubleshooting#run-info)。

有时需要区分“没有给奖励”和“明确给零分”。`int?` 可以表示一个整数或缺失。`0`、`false`、空字符串和空列表都是存在的值。

## 给缺失的数据一个默认值

```mcfpp
data Reward {
    var amount: int?
}

func points(amount: int? = null): int {
    return amount ?: 7
}

@Run
func main() {
    var gift: Reward? = null
    print(gift?.amount ?: 7)
    gift = { amount: 0 }
    print(gift?.amount ?: 7)
    print(points(0))
    print(points())
}
```

输出依次为 `7`、`0`、`0`、`7`。`gift?.amount` 在对象缺失时跳过字段读取。`?:` 只在左侧缺失时计算右侧。把安全访问的结果作为普通实参前，先用 `?:` 给出一个确定值。`points` 接收可空参数，`= null` 让调用者也能省略这个参数。

## 更新已有记录

```mcfpp
data Settings { var delay: int? }

@Run
func main() {
    var settings: Settings = { delay: 20 }
    var incoming: int?
    settings.delay = incoming
    print(settings.delay ?: 5)
    incoming = 0
    settings.delay = incoming
    print(settings.delay ?: 5)
    settings.delay = null
    print(settings.delay ?: 5)
}
```

| 操作 | 打印 | 原因 |
| --- | --- | --- |
| `settings.delay = incoming` | `20` | 来源缺失，保留目标原值 |
| `incoming = 0` 后再次赋值 | `0` | 零会覆盖旧值 |
| `settings.delay = null` | `5` | 显式清除字段，读取时使用默认值 |

构造新记录时，可写 `var s: Settings = {}`，也可写 `{ delay: incoming }` 转发可空来源。来源缺失时新记录省略该键。直接写 `{ delay: null }` 会报错。必需字段无法删除。

## 先判断，再调用

```mcfpp
func applyBonus(value: int?, bonus: ((int) -> int)? = null): int {
    var base = value ?: return 0
    if bonus != null { return bonus(base) }
    return base
}

@Run
func main() {
    print(applyBonus(null))
    print(applyBonus(5))
    print(applyBonus(5, { it * 3 }))
}
```

输出 `0`、`5`、`15`。外层括号让 `?` 修饰整个函数值。`?: return` 在缺失时退出当前函数或 lambda。通过判空后可以直接使用回调，重新赋值后需要重新判断。

- `child?.update(expensive())` 在接收者缺失时跳过实参求值和调用。`child?.count = next()` 也会跳过右侧。
- `value!!` 直接读取，不生成检查或默认值。后续读取仍需证明值存在。传给必需参数前，优先用 `?:` 或 `!= null`。
- `var`、普通形参和模板字段可以标 `?`。`const` 需要完整的编译期值。可选字段不能同时声明自定义访问器。需要表示多种类型的值时见[联合类型](./guards)。
