# Read an MCFPP program

In your [first project](./quickstart/01project/01create-project), replace `src/main/mcfpp/main.mcfpp` with this code. Each completed task earns points. The calculation skips unfinished tasks.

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

Run `mcfpp build -O0`, install the datapack and run `/reload` and `/function hello:main`. Expect `8` followed by `Bonus unlocked`. Change the second `done` to `true`, rebuild and update the pack in the world. The score should become `16`.

## Follow the call

1. [`@Run`](./quickstart/02base/04top-statements) marks a manual entry. `tasks` in `main` is a [list](./quickstart/08nbt/02list). Each element supplies both fields declared by `Task`.
2. [`func total`](./quickstart/04function/01define-and-call) accepts the list. The `: int` after the parameter list promises an integer result. `sum` gets its type from `0`.
3. [`for` and `if`](./quickstart/02base/03logic-statements) inspect three tasks. Only 3 and 5 enter `sum`. `return` sends the result to the caller.
4. `print` shows the result. When the condition holds, the [vanilla command](./quickstart/02base/05original-command) starting with `/` broadcasts a message.

## Try two changes

- Raise the threshold to `10`. The original list still prints `8` and skips the broadcast. Use [`ScoreRef`](./quickstart/02base/06references) to keep scores between calls.
- Write a [source test](./quickstart/01project/07source-tests) for `total` with an empty list. Expect `0`. Then try the same calculation with [collection callbacks](./quickstart/advanced/collections).

[Explore other language features](./quickstart/) · [Browse complete projects](./examples/)
