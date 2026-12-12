---
lastUpdated: true
---

# 单例与伴随对象

`object data` 创建一个全局可用的对象。想让多个函数共用一份设置时，可以把设置放在这里。用对象名读取字段和调用函数。

```mcfpp
object data Settings {
    var reward: int = 10

    func amount(): int {
        return Settings.reward
    }
}

@Run
func main() {
    print(Settings.amount())
}
```

这个例子打印 `10`。任何能访问 `Settings` 的函数都可以读取 `Settings.reward`。执行 `Settings.reward = 20` 后，下一次调用 `Settings.amount()` 就会得到 `20`。

编译器按依赖顺序初始化对象。用到库中的对象时，编译器也会安排它的初始化。

## 给模板加一个伴随对象

`data` 和 `object data` 同名时，模板用来创建值，伴随对象用来保存共用的设置或函数。

```mcfpp
data Reward {
    var amount: int = 5
}

object data Reward {
    var defaultAmount: int = 10
}

@Run
func main() {
    var reward = Reward()
    print(reward.amount)
    print(Reward.defaultAmount)
}
```

这段代码打印 `5` 和 `10`。`Reward.defaultAmount` 是伴随对象里的设置。`reward.amount` 来自模板的字段初值。如果希望创建奖励时使用共享设置，可以在模板的 `new` 中读取 `Reward.defaultAmount`。

给泛型模板添加伴随对象时，两处使用相同的只读参数声明。
