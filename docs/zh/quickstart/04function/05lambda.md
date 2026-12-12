---
lastUpdated: true
---

# 函数值与 lambda

有时函数接收的是一个数字，有时接收的是“怎样处理这个数字”。例如，同一个分数可以翻倍，也可以加一。把处理方式当作参数传进去，调用者就能选择计算规则。

## 函数也有类型

`(int) -> int` 读作“接收一个整数，返回一个整数”。`{ value -> value * 2 }` 符合这个类型。它是一个 **Lambda**，也就是就地写出的匿名函数。箭头左边给参数起名，右边说明怎样计算结果。

当一个函数接收另一个函数，并在需要的时候调用它，传进来的这个函数就叫作**回调**。下面的 `apply` 把收到的 `value` 交给回调 `transform` 处理。

```mcfpp
func apply(value: int, transform: (int) -> int): int {
    return transform(value)
}

@Run
func main() {
    var add: (int, int) -> int = { left, right -> left + right }
    print(add(2, 3))

    print(apply(5, { value -> value * 2 }))
    print(apply(5) { it + 1 })
}
```

`add` 保存的是接收两个整数的函数，所以 `add(2, 3)` 得到 `5`。后面两次 `apply` 的输入都是 `5`，不同的回调分别算出 `10` 和 `6`。

最后一个参数是 Lambda 时，可以写在调用括号外。它只有一个参数时，还可以用默认名称 `it`。因此 `apply(5) { it + 1 }` 和 `apply(5, { value -> value + 1 })` 含义相同。

## 返回值与捕获

lambda 的最后一个表达式提供结果。也可以用 `return` 提前返回。需要结果时，将最后的表达式保留为表达式，省略其后的分号。

lambda 创建时会复制使用到的局部变量值：

```mcfpp
@Run
func main() {
    var bonus = 3
    var addBonus: (int) -> int = { value -> value + bonus }
    bonus = 9
    print(addBonus(2))
}
```

上例输出 `5`，因为 `addBonus` 保存了创建时的 `bonus = 3`。顶层变量通过对应的共享存储访问。普通 lambda 在调用时使用调用点的游戏执行上下文。

## 使用命名函数

```mcfpp
func doubleScore(value: int): int {
    return value * 2
}

@Run
func main() {
    var transform: (int) -> int = doubleScore
    print(transform(6))
}
```

函数值适合计分转换、列表处理和可复用回调。直接读写外部数据时，可以配合 [`tryRead`](../02base/06references)。

## 花括号的目标类型

`var identity: (int) -> int = { it }` 的目标是函数，`it` 因此是回调参数。`var x = 3` 之后的 `var point = { x }` 则建立含 `x` 字段的对象，相当于 `{ x: x }`。遇到空花括号也可以先写出期望类型，例如 `var action: () -> void = {}`，再把 `action` 传给调用方。
