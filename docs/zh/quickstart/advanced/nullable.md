# 可空变量、参数与字段

::: tip 初次阅读
只需给缺失的值提供默认值时，看 `?` 和 `?:` 的例子即可。“先判断，再调用”涉及[函数值](../04function/05lambda)，可以稍后再读。
:::

如果任务没有指定奖励，就按默认的 7 分结算。如果明确写了 0 分，就按 0 分结算。这里需要区分**没有值**和**值为零**。

`int?` 中的 `?` 表示允许缺失。`amount ?: 7` 表示有值就用 `amount`，只有值缺失时才用 `7`。同样，`false`、空字符串和空列表也都算有值。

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

前两次打印使用了**安全访问** `gift?.amount`。第一次 `gift` 缺失，程序跳过字段读取，使用默认值 `7`。第二次拿到了金额 `0`，因此直接打印 `0`。只有左边的值缺失时，`?:` 才会计算右边的表达式。

后两次调用说明了形参声明中两个符号的作用。`int?` 允许金额缺失，`= null` 允许调用者省略这个参数。所以 `points(0)` 返回 `0`，`points()` 返回 `7`。

如果另一个函数需要普通的 `int`，可以像例子中的 `print` 一样，先用 `?:` 给出确定值再传入。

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

这里最容易混淆的是**没有提供更新**与**主动清除**。前者保留原来的 `20`，后者明确移除了原来的值。必需字段无法删除。

::: details 新建记录时如何省略字段
新建记录时可以写 `var s: Settings = {}`，也可以写 `{ delay: incoming }`。如果 `incoming` 缺失，后一种写法也会省略这个键。直接在记录里写 `{ delay: null }` 会报错。
:::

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
