---
lastUpdated: true
---

# 定义与调用函数

函数给一段代码起名字。定义函数时说明它接受什么数据、要做什么。调用函数时，程序才执行其中的语句。`print` 就是一个常用函数，也可以用 `func` 定义自己的函数。

```mcfpp
func add(left: int, right: int): int {
    return left + right
}

@Run
func main() {
    var result = add(2, 3)
    print(result)
}
```

这里有两个函数。游戏通过 `@Run` 标记的入口调用 `main`，`main` 又调用 `add`。普通函数可以直接从其他函数调用。

在 `add(left: int, right: int): int` 中，括号里的 `left` 和 `right` 叫作**参数**。它们各接收一个整数。右括号后的 `: int` 说明结果也是整数。

调用 `add(2, 3)` 时，`left` 是 `2`，`right` 是 `3`。`return` 把和 `5` 交回调用处，存入 `result`。屏幕上的输出来自下一行 `print(result)`。

## 返回结果

`return expression` 结束函数并返回一个值。有返回类型的函数，每条可达路径都应提供相应结果。

```mcfpp
func clamp(value: int): int {
    if value > 10 {
        return 10
    }
    return value
}

@Run
func main() {
    print(clamp(15))
}
```

传入 `15` 时，第一个 `return` 直接返回上限 `10`，后面的语句不再执行。传入 `6` 时，程序会走到最后一行，返回 `6`。

像 `main` 这样省略返回类型的函数返回 `void`，表示调用者不会得到一个值。这类函数可以用单独的 `return` 提前结束。

## 普通参数按值传递

```mcfpp
func increase(value: int): int {
    value += 1
    return value
}

@Run
func main() {
    var count = 2
    var next = increase(count)
    print(count)
    print(next)
}
```

输出依次为 `2` 和 `3`。`value` 得到的是 `count` 的副本。`value += 1` 改变了副本，所以 `count` 仍是 `2`，接收返回值的 `next` 才是 `3`。如果希望直接更新 `count`，可以写 `count = increase(count)`。

其他传参方式各有用途。更新游戏中的数据可传入[地址引用](../02base/06references)，传递处理逻辑可用[函数值](./05lambda)。尖括号 `<...>` 中的只读参数用于[类型参数和编译时配置](../07generic/02generic_function)。
