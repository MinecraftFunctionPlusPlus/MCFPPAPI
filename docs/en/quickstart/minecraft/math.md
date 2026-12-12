---
lastUpdated: true
---

# Math functions

Import `mcfpp.math:*` to take roots, round numbers, and use trigonometry. In this example, `lerp` finds a point a quarter of the way from `0` to `8`.

```mcfpp api=mcfpp-lang,mcfpp-stdlib
import mcfpp.math:*

@Run
func main() {
    print(isqrt(26))
    print(floorMod(-1, 4))
    print(lerp(0.0, 8.0, 0.25))
}
```

`isqrt(26)` gives `5`. `floorMod(-1, 4)` gives `3`, which lets an index wrap between `0` and `3`. `lerp` uses `a + (b - a) * t` to get `2.0`. Factors below `0` or above `1` extend the line past an endpoint.

## Keep a value in range and calculate a direction

```mcfpp api=mcfpp-lang,mcfpp-stdlib symbols=mcfpp.math:clamp,mcfpp.math:sinCos,mcfpp.lang:print
import mcfpp.math:*

@Run
func main() {
    print(clamp(120, 0, 100))
    var direction = sinCos(0.0)
    print(direction.sin)
    print(direction.cos)
}
```

`clamp` caps `120` at `100`. `sinCos` returns the sine and cosine together. At zero radians they are `0.0` and `1.0`. Trigonometric functions use radians. Use `toRadians` to convert from degrees.

| Result | Function |
| --- | --- |
| An absolute value, the smaller value, or the larger value | `abs(x)`, `min(x, y)`, `max(x, y)` |
| Round down, up, or toward zero | `floor(x)`, `ceil(x)`, `trunc(x)` |
| Square, square root, or cube root | `square(x)`, `sqrt(x)`, `cbrt(x)` |
| Angle from a pair of coordinates | `atan2(y, x)`, in radians |

`pow(float, float)` requires Minecraft 26.3. Store the result of a math function in a `var`.
