---
lastUpdated: true
---

# Conditions and loops

A program might choose a title based on a score or calculate a reward for each item in a list. A condition chooses a branch. A loop repeats an operation.

## if and else

The expression following `if` must produce a Boolean value. If the result is `true`, the statements inside the braces run. Parentheses around the condition are optional.

```mcfpp
@Run
func main() {
    var score = 7
    if score >= 10 {
        print("Gold")
    } else if score >= 5 {
        print("Silver")
    } else {
        print("Bronze")
    }
}
```

Conditions are checked in order. The score of `7` misses the first threshold of `10` but reaches `5`, so the program prints `Silver`. The final `else` runs only when all previous conditions fail.

A score of `12` prints only `Gold`. An `if … else if … else` chain takes the first matching branch. Two separate `if` statements each evaluate their own condition.

## Iterating with for

```mcfpp
@Run
func main() {
    var rewards = [3, 8, 5]
    var total = 0
    for (reward: rewards) {
        total += reward
    }
    print(total)
}
```

`[3, 8, 5]` is a [list](../08nbt/02list). In `for (reward: rewards)`, the name on the right of the colon refers to the whole list. The name on the left holds one item at a time.

The loop starts with `total` initialized once to `0`. Successive additions bring it to `3`, `11` and `16`. Since `print` is outside the loop, it prints only the final `16`.

## while and do while

Use `while` when a condition determines how long to repeat. It checks before each pass. A `do while` loop executes its body once before checking.

```mcfpp
@Run
func main() {
    var count = 0
    while count < 3 {
        print(count)
        count += 1
    }

    do {
        count -= 1
    } while count > 0
}
```

The first loop prints `0`, `1` and `2`. When `count` reaches `3`, its condition becomes false. The second loop reduces it from `3` to `0`. If it entered the second loop at `0`, the first subtraction would still run, yielding `-1`.

## Skipping an iteration or ending the loop

`continue` skips the rest of the current iteration. `break` leaves the current loop.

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

`1..8` is the integer range from `1` through `8`. The loop skips the addition for even numbers `2` and `4`. At `6` it exits, so `7` and `8` are never visited. The result is `1 + 3 + 5 = 9`.

An ordinary loop runs within one function call. To put game ticks between actions, see [scheduling](../minecraft/displays).
