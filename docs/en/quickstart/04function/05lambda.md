---
lastUpdated: true
---

# Function values and lambdas

A function can receive both a score and a rule for changing it. One caller might want to double a score, another to add one. Passing the rule as an argument lets each caller choose.

## Functions have types

Read `(int) -> int` as “takes an integer and returns an integer.” The expression `{ value -> value * 2 }` fits this type. It is a **lambda**, an unnamed function written in place. The left side of the arrow names its parameter and the right side computes the result.

A **callback** is a function passed to another function for it to call. Here `apply` passes `value` to its callback `transform`.

```mcfpp
func apply(value: int, transform: (int) -> int): int {
    return transform(value)
}

@Run
func main() {
    var add: (int, int) -> int = { left, right -> left + right }
    print(add(2, 3))

    print(apply(5, { value -> value * 2 }))
    print(apply(5) { it + 1 })
}
```

The variable `add` holds a function of two integers, so `add(2, 3)` gives `5`. The calls to `apply` both start from `5`. Their callbacks produce `10` and `6` respectively.

A lambda supplied as the final argument can appear after the closing parenthesis. Its only parameter can use the default name `it`. Thus `apply(5) { it + 1 }` means the same as `apply(5, { value -> value + 1 })`.

## Results and captured values

The lambda's final expression supplies its result. Use `return` for an early result. Keep a result expression without a trailing semicolon.

A lambda copies local values when you create it:

```mcfpp
@Run
func main() {
    var bonus = 3
    var addBonus: (int) -> int = { value -> value + bonus }
    bonus = 9
    print(addBonus(2))
}
```

This prints `5` because `addBonus` captured `bonus = 3`. Top-level variables use their shared storage. An ordinary lambda uses the game's execution context at its call site.

## Use a named function

```mcfpp
func doubleScore(value: int): int {
    return value * 2
}

@Run
func main() {
    var transform: (int) -> int = doubleScore
    print(transform(6))
}
```

Use function values for score transformations, collection processing, and reusable callbacks. Use [`tryRead`](../02base/06references) when reading external data.

## How braces get their type

In `var identity: (int) -> int = { it }`, the declared function type makes `it` a callback parameter. After `var x = 3`, the expression `var point = { x }` creates an object equivalent to `{ x: x }`. For an empty callback, give it a function type first, for example `var action: () -> void = {}`, then pass `action` to its caller.
