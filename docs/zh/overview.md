# 程序示例：奖励结算

一个任务有两条信息，完成它能得到多少分，以及它是否已经完成。计算总分时，只统计已完成的任务。这里用一段完整的程序说明[数据模板](./quickstart/06template/01define)、[列表](./quickstart/05nbt/02list)和[函数](./quickstart/04function/01define-and-call)怎样配合。

## 数据、计算和入口

`Task` 描述一项任务。`total` 负责计算总分。游戏调用 `main` 时，才会创建列表并把它交给 `total`。

```mcfpp
data Task {
    var points: int
    var done: bool
}

func total(tasks: list<Task>): int {
    var sum = 0
    for (task: tasks) {
        if task.done {
            sum += task.points
        }
    }
    return sum
}

@Run
func main() {
    var tasks: list<Task> = [
        { points: 3, done: true },
        { points: 8, done: false },
        { points: 5, done: true }
    ]
    var earned = total(tasks)
    print(earned)
    if earned >= 8 {
        /say Bonus unlocked
    }
}
```

## 一次调用中的数据变化

`tasks` 表示整份列表。`for` 每次让 `task` 代表其中一项，`task.done` 就是这一项的完成状态。`sum` 在进入循环前初始化为 `0`。

| 当前任务 | 是否完成 | 本轮计算 | 累计分数 |
| --- | --- | --- | --- |
| 3 分 | 是 | `0 + 3` | `3` |
| 8 分 | 否 | 跳过加分 | `3` |
| 5 分 | 是 | `3 + 5` | `8` |

`return sum` 把 `8` 交给 `main`，成为 `earned` 的值。`print` 显示 `8`。因为 `>=` 包含等于的情况，游戏还会广播 `Bonus unlocked`。

## 计算规则和奖励门槛

第二项的 `done` 决定它能否计入总分。若三项都完成，`total` 就会返回 `16`。门槛由 `main` 决定。即使门槛提高到 `10`，原来这份列表的总分仍是 `8`，只有广播会被跳过。

`sum` 每次调用都会重新从零开始。需要把分数保存到记分板时，可以用 [`ScoreRef`](./quickstart/02base/06references)。同类计算也可以写成[集合回调](./quickstart/advanced/collections)。
