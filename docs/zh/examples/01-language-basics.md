# 01 · 范围、递归与浮点数

`sumTo(5)` 计算从 1 到 5 的和。`1..limit` 包含两端，所以 `value` 会依次取到 1、2、3、4 和 5。每轮循环都把当前的 `value` 加到同一个变量 `total` 上。

```mcfpp
func sumTo(limit: int): int {
    var total = 0
    for (value : 1..limit) {
        total += value
    }
    return total
}
```

## 三行输出从哪里来

循环开始前 `total` 为 `0`。五次累加后，它依次变为 `1`、`3`、`6`、`10`、`15`。这就是 `main` 打印的第一行 `sum=15`。

第二行 `factorial=120` 来自递归。递归指函数在自己的函数体里调用自己。

```mcfpp
func factorial(value: int): int {
    if (value <= 1) { return 1 }
    return value * factorial(value - 1)
}
```

`factorial(5)` 要等 `factorial(4)` 返回后才能做乘法。每次调用都把参数减一，直到 `factorial(1)` 直接返回 `1`。各层再依次乘上 `2`、`3`、`4`、`5`，最后得到 `120`。

第三行 `2.5` 来自 `half(5.0)`。目标版本为 26.3 时，函数用浮点数除法把 `5.0` 除以 `2.0`。

## 省略奖励参数时的默认值

测试中的 `award(base: int, bonus: int = 5)` 把两个参数相加。`award(10)` 使用默认奖励 `5`，得到 `15`。`award(10, 7)` 指定了奖励，得到 `17`。

游戏入口为 `/function showcase.basics:main`。

[完整源码](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/01-language-basics/src/main/mcfpp/main.mcfpp) · [测试](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/01-language-basics/src/test/mcfpp/basics_test.mcfpp)
