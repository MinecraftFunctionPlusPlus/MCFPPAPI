---
lastUpdated: true
---

# Define and call functions

A function gives a name to a piece of code. Its definition describes its inputs and behavior. A call runs the code. You have already seen the built-in `print` function. Use `func` to define your own.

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

The game calls `main` through the entry marked `@Run`. In turn, `main` calls `add`. An ordinary function like `add` can be called directly by other functions.

In `add(left: int, right: int): int`, `left` and `right` are **parameters**. Each receives an integer. The `: int` after the closing parenthesis says that the result is also an integer.

When `main` calls `add(2, 3)`, `left` is `2` and `right` is `3`. The `return` statement sends the sum, `5`, back to the caller, which stores it in `result`. The next line, `print(result)`, displays that value.

## Return a result

`return expression` ends the function and returns a value. Each reachable path in a result-producing function must provide a matching result.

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

With an input of `15` the first `return` gives back the limit, `10`, and execution stops there. An input of `6` reaches the last line, which returns `6`.

Omitting the return type, as `main` does, means `void`. The caller receives no value. Use `return` alone to end a `void` function early.

## Ordinary parameters copy values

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

The output is `2` followed by `3`. The parameter `value` gets a copy of `count`. Updating the copy leaves `count` at `2`, while `next` receives `3`. To update `count` itself, write `count = increase(count)`.

Pass an [address reference](../02base/06references) to update game data or a [function value](./05lambda) to pass behavior. Read-only parameters in `<...>` provide [type parameters and compilation settings](../07generic/02generic_function).
