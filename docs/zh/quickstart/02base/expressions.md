# 名称、表达式与运算符

普通名称区分大小写。名字中有点、空格或关键字时，用反引号把它作为一个标识符。以下记录有一个名为 `a.b` 的键。

```mcfpp
data Packet {
    var `a.b`: int
}

func pack(`a.b`: int): Packet {
    return { `a.b` }
}

@Run
func main() {
    var packet = pack(4)
    packet.`a.b` += 3
    print(packet.`a.b`)
}
```

输出 `7`。`{ x }` 把同名变量写入字段，等价于 `{ x: x }`。反引号只界定名称，实际 NBT 键中没有反引号。读写命令存储时，优先用[带类型的字段投影](../minecraft/projections)。

## 从高到低的常用优先级

| 运算 | 写法 | 结果 |
| --- | --- | --- |
| 访问 | `v.x` · `v[i]` · `v?.x` · `v!!` | 字段、下标、安全访问、直接读取 |
| 一元与视图 | `!ready` · `-x` · `a as T` | 取反、负值、选择类型视图 |
| 乘法类 | `*` · `/` · `%` | 乘、除、取余 |
| 加法类 | `+` · `-` | 数值加减，字符串或文本拼接 |
| 缺省 | `a ?: b` | 左侧缺失才使用右侧 |
| 大小 | `<` · `<=` · `>` · `>=` | 比较得到 bool |
| 相等 | `==` · `!=` | 比较相等或不等 |
| 逻辑与 | `&&` | 两个条件都成立 |
| 逻辑或 | `\|\|` | 至少一个条件成立 |

```mcfpp
func qualifies(base: int, bonus: int?, active: bool): bool {
    var total = base + (bonus ?: 0) * 2
    return active && total >= 10
}

@Run
func main() {
    if qualifies(4, 3, true) { print("pass") }
    if !qualifies(4, null, true) { print("retry") }
}
```

先处理缺失的奖励，再乘 2。两次总分为 10 和 4，依次打印 `pass`、`retry`。`=` 赋值，`==` 比较。`+=`、`-=`、`*=`、`/=` 和 `%=` 会把运算结果写回左侧。用括号明确 `?:` 与算术的组合方式。

## 循环中跳过或停止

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

`continue` 跳过偶数，`break` 在 6 处结束循环，累加 `1 + 3 + 5` 得到 `9`。`return` 则退出所在函数或回调。继续阅读[条件与循环](./03logic-statements)、[整数范围](../advanced/containers)和[可空值](../advanced/nullable)。
