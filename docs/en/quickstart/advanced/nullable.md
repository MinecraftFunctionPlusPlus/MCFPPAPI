# Nullable variables, parameters and fields

Use `mcfpp build` in a project targeting Minecraft 26.3. Run each example with a `main` function separately. For missing output, see [troubleshooting](../01project/05troubleshooting#run-info).

A missing reward and a reward of zero mean different things. `int?` can hold an integer or be absent. Zero, `false`, empty strings and empty lists are present values.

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

The output is `7`, `0`, `0`, `7`. `gift?.amount` skips the read when the object is absent. `?:` evaluates its right side only when the left side is missing. Resolve a safe access with `?:` before using its result as an ordinary argument. `points` accepts a nullable parameter. The default `= null` also lets callers omit the argument.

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
