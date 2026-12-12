# 02 · Give a position a name

`Position` supplies `x` and `y`, and `Named` supplies `name`. The `Marker` factory returns all three fields together with its own `active` field. Each shorthand key reads the local variable of the same name. The instance method `total()` can read coordinates through `this`.

```mcfpp
data Marker: Position, Named {
    var active: bool
    new(x: int, y: int, name: string) {
        return { x, y, name, active: true }
    }
    func total(): int { return this.x + this.y }
}
```

## Why the output contains two sevens

`Marker.new(3, 4, "spawn")` creates a named position. The `label` function only requires a `name: string` field, so it can read and return `spawn`.

| Output from `main` | Origin |
| --- | --- |
| `spawn` | Name of the marker |
| `7` | The sum of the coordinates, `3 + 4`, stored in a `Box<int>` |
| `7` | The default from `?: 7` when `amount` is missing |
| `0` | The explicit value of `amount` |

The last two lines show how [nullable values](../quickstart/advanced/nullable) distinguish a missing field from a field containing zero.

The in-game entry point is `/function showcase.models:main`.

[Full source](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/02-data-models/src/main/mcfpp/main.mcfpp) · [Tests](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/02-data-models/src/test/mcfpp/models_test.mcfpp)
