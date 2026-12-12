---
lastUpdated: true
---

# 数据模板

一项奖励通常有名称和数量。把两者放在同一条记录里，函数就可以一次接收整项奖励。`data` 给这样的记录定义一个类型，并说明它应当有哪些**字段**。

## 字段和字段值

```mcfpp
data Reward {
    var amount: int
    var label: string
}
```

`Reward` 是类型名。`amount` 和 `label` 是两个字段名。前者保存整数，后者保存字符串。声明模板时只规定了数据的形状，具体的奖励还需要填入值。

例如，`var reward: Reward = { amount: 10, label: "Daily reward" }` 创建了一项奖励。`reward.amount` 读到 `10`，`reward.label` 读到 `"Daily reward"`。字段名和类型由编译器检查。

## 工厂和实例方法

如果许多地方都需要创建奖励，可以在模板里定义一个名为 `new` 的函数来组装字段。这种返回新值的函数叫作**工厂**。下面的完整定义还为奖励增加了一个显示自身内容的方法 `show`。

```mcfpp
data Reward {
    var amount: int
    var label: string

    new(amount: int, label: string) {
        return { amount, label }
    }

    func show() {
        print(this.label)
        print(this.amount)
    }
}

@Run
func main() {
    var reward = Reward.new(10, "Daily reward")
    reward.amount += 5
    reward.show()
}
```

`Reward.new(10, "Daily reward")` 和 `Reward(10, "Daily reward")` 调用同一个工厂。返回值 `{ amount, label }` 从两个同名参数取值。每条成功返回的路径都需要提供全部必需字段。

调用 `reward.show()` 时，`this` 指向这项奖励。因为 `amount` 已经增加了 `5`，`show` 会依次打印 `Daily reward` 和 `15`。

::: details 从旧版 constructor 迁移
普通数据模板中，原先在 `constructor` 里逐项写入 `this` 的字段，现在由 `new` 组成一条记录并返回。实例方法仍通过 `this` 访问当前对象。
:::

## 复制对象值

数据模板采用值语义。下面的修改只更新副本：

```mcfpp
data Reward {
    var amount: int = 10
}

@Run
func main() {
    var original = Reward()
    var copy = original
    copy.amount = 20
    print(original.amount)
    print(copy.amount)
}
```

因为字段初值足以组成完整的 `Reward`，编译器提供无参工厂 `Reward()`。示例依次打印 `10` 和 `20`。

接下来可以使用[嵌套模板](./02template-nest)、[单例对象](./06object)和[继承](./07inheritance)。需要通用字段类型时，使用[泛型模板](../07generic/03generic_class)。
