# 读懂一个 MCFPP 程序

在[第一个工程](./quickstart/01project/01create-project)里，把 `src/main/mcfpp/main.mcfpp` 换成下面的代码。现在每完成一项任务就得到一笔奖励，结算时跳过未完成的任务。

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

运行 `mcfpp build -O0`，安装数据包并执行 `/reload` 和 `/function hello:main`。先看到 `8`，再看到 `Bonus unlocked`。把第二项的 `done` 改成 `true`，重新构建并更新世界中的包，分数应变成 `16`。

## 从入口向下读

1. [`@Run`](./quickstart/02base/04top-statements) 标记手动入口。`main` 中的 `tasks` 是一个[列表](./quickstart/05nbt/02list)。每个元素必须包含 `Task` 声明的两个字段。
2. [`func total`](./quickstart/04function/01define-and-call) 接收这个列表。参数表后的 `: int` 约定返回整数，`sum` 的类型从 `0` 推断。
3. [`for` 与 `if`](./quickstart/02base/03logic-statements) 依次检查三项，只把 3 和 5 加到 `sum`。`return` 将结果交给调用者。
4. `print` 显示结果。满足条件时，以 `/` 开头的[原生命令](./quickstart/02base/05original-command)发出广播。

## 再试两个变化

- 将奖励门槛提到 `10`。原始列表仍打印 `8`，广播会跳过。需要保存跨调用的分数时，使用 [`ScoreRef`](./quickstart/02base/06references)。
- 为 `total` 加一个[源码测试](./quickstart/01project/07source-tests)，传入空列表，期望值为 `0`。再尝试用[集合回调](./quickstart/advanced/collections)计算同样的奖励。

[查找其他语言功能](./quickstart/) · [浏览完整工程](./examples/)
