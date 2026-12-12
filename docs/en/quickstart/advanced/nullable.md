# Nullable variables, parameters and fields

::: tip On a first read
To supply a default, start with `?` and `?:`. The final section uses [function values](../04function/05lambda) and can wait until you need optional callbacks.
:::

Suppose a task awards a default of 7 points when an amount is missing. A task that explicitly awards zero should still give zero. The distinction is between **a missing value** and **a value of zero**.

The `?` in `int?` allows the value to be missing. The expression `amount ?: 7` uses `amount` when present and `7` only when absent. Likewise, `false`, an empty string and an empty list are all present values.

## Supply a fallback

```mcfpp
data Reward {
    var amount: int?
}

func points(amount: int? = null): int {
    return amount ?: 7
}

@Run
func main() {
    var gift: Reward? = null
    print(gift?.amount ?: 7)
    gift = { amount: 0 }
    print(gift?.amount ?: 7)
    print(points(0))
    print(points())
}
```

The first two calls use **safe access** through `gift?.amount`. At first `gift` is absent, so the field read is skipped and the default `7` is used. The second call reads an amount of `0` and prints it. The right side of `?:` runs only when the left side is missing.

The next two calls show what each part of the parameter declaration means. The type `int?` allows a missing value. The default `= null` lets callers omit the argument. Thus `points(0)` returns `0` and `points()` returns `7`.

For a function that expects an ordinary `int`, use `?:` to supply a definite value before passing the argument, as in the calls to `print` above.

## Update an existing record

```mcfpp
data Settings { var delay: int? }

@Run
func main() {
    var settings: Settings = { delay: 20 }
    var incoming: int?
    settings.delay = incoming
    print(settings.delay ?: 5)
    incoming = 0
    settings.delay = incoming
    print(settings.delay ?: 5)
    settings.delay = null
    print(settings.delay ?: 5)
}
```

| Operation | Output | Why |
| --- | --- | --- |
| `settings.delay = incoming` | `20` | An absent source leaves the existing destination intact |
| `incoming = 0` then assign again | `0` | Zero overwrites the previous value |
| `settings.delay = null` | `5` | Explicit removal triggers the fallback on read |

For a new record use `var s: Settings = {}` or forward a nullable source with `{ delay: incoming }`. A missing source omits the key. A literal `{ delay: null }` is invalid. Required fields cannot be removed.

## Check before calling

```mcfpp
func applyBonus(value: int?, bonus: ((int) -> int)? = null): int {
    var base = value ?: return 0
    if bonus != null { return bonus(base) }
    return base
}

@Run
func main() {
    print(applyBonus(null))
    print(applyBonus(5))
    print(applyBonus(5, { it * 3 }))
}
```

This prints `0`, `5` and `15`. The outer parentheses put `?` on the entire function value. `?: return` exits the current function or lambda on absence. The check makes the callback callable in that branch. Check again after reassignment.

- `child?.update(expensive())` skips both argument evaluation and the call if the receiver is absent. `child?.count = next()` also skips the right side.
- `value!!` reads directly without a check or default. Later reads still need evidence of presence. Prefer `?:` or `!= null` before passing a required argument.
- Use `?` on variables, ordinary parameters and template fields. `const` requires a complete compile time value. Optional fields cannot declare accessors. For values with several possible types see [unions](./guards).
