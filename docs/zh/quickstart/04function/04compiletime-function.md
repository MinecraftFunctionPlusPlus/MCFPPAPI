# 编译期函数与枚举值

::: tip 可以稍后阅读
本页用到[枚举](../advanced/enums)。直接给成员写固定值时可以跳过这里。若几个成员的值遵循同一套计算规则，`const func` 能把规则写在一起。
:::

枚举绑定可以使用 `const func` 计算固定值。下例把档位换算为积分。计算在定义枚举时完成，运行时只需要选中对应成员。

```mcfpp
const func times(n: int): int { return n * 2 }

enum Scale {
    small = times(2)
    big = times(4)
}

@Run
func main() {
    print(Scale.big.data)
}
```

输出 `8`。`Scale.big.value` 是从 0 开始的声明序号 `1`，`Scale.big.data` 才是绑定的数值。绑定必须在编译时可求值、可编码为 NBT，并与其他成员的值不同。

| 目的 | 写法 |
| --- | --- |
| 给枚举计算固定载荷 | `const func` |
| 给本地常量一个已知初值 | `const amount = 4 * 2` |
| 按不同已知值生成函数 | [`func scale<N: int>(v: int): int`](../07generic/01concrete_var) |
| 在调用处展开代码 | [`inline func`](./03inline-function) |
| 读取每次调用时的分数 | [`func`](./01define-and-call) · [`ScoreRef`](../02base/06references) |

0.2.0 对局部 `const amount = times(4)` 会报告初值不完整。此处直接写常量表达式即可。原生数学函数即使参数已知也可能在游戏中计算。详见[枚举](../advanced/enums)与[数学函数](../minecraft/math)。
