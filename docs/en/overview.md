# Example program: reward totals

Each task has a point value and a completion status. Only completed tasks count toward the total. This example shows how [data templates](./quickstart/09template/01define-and-instantiate), [lists](./quickstart/08nbt/02list) and [functions](./quickstart/04function/01define-and-call) work together.

## Data, calculation and entry point

`Task` describes one task. The function `total` calculates the score. When the game calls `main`, it creates the list and passes it to `total`.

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

## How the total changes during a call

The name `tasks` refers to the whole list. Each pass through `for` takes one `task` from it, and `task.done` is its completion status. The variable `sum` starts at `0` before the loop.

| Task | Completed | Calculation | Running total |
| --- | --- | --- | --- |
| 3 points | Yes | `0 + 3` | `3` |
| 8 points | No | Skip the addition | `3` |
| 5 points | Yes | `3 + 5` | `8` |

The statement `return sum` gives `8` back to `main` as the value of `earned`. The call to `print` displays `8`. Since `>=` includes equality, the game also broadcasts `Bonus unlocked`.

## Calculation and reward threshold

The second task's `done` field determines whether it contributes to the total. With all three complete, `total` returns `16`. The threshold belongs to `main`. Raising it to `10` leaves the original list's score at `8` and suppresses the broadcast.

Each call starts `sum` at zero again. Use [`ScoreRef`](./quickstart/02base/06references) to keep a score on the scoreboard. [Collection callbacks](./quickstart/advanced/collections) show another way to express the same calculation.
