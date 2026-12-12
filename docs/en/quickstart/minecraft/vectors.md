# Vectors and quaternions

::: tip Displacement and rotation are separate topics
For a point one block above the current position, `~ ~1 ~` is enough. Vectors describe displacements between points. The final section on quaternions can wait until you need smooth changes in orientation.
:::

A `pos3` in a command describes a destination. A displacement vector gives the change along each axis from a starting point. These operations use Minecraft 26.3, selected with `version = "26.3"` at the top of `mcfpp.toml`.

## Calculate a displacement

The endpoints share a height and differ by three blocks on X and four on Z. Subtracting the start from the finish gives a displacement of `(3, 0, 4)`.

```mcfpp api=mcfpp-reference
@Run
func main() {
    var start = ivec3(10, 64, 20)
    var finish: vec3 = [13, 64, 24]
    var delta = finish - start
    print(delta[0])
    print(delta[-1])
    print(delta.length())
    delta[1] = 2
    print((start + delta) == finish)
}
```

The first two components you read are `3` and `4`. `length()` returns the Euclidean length `5.0` as a `float`. Changing the Y component moves the computed endpoint two blocks up, so the comparison yields `false`.

| Expression | Rule |
| --- | --- |
| `ivec3(1, 2, 3)` · `vec3(1, 2, 3)` | Same integer vector type. The suffix is a positive dimension. Supply exactly that many positional arguments |
| `fvec2(3, 4.5)` | Floating vector. Integer components promote to float |
| `v[i]` · `v[-1]` | Zero based. Use -1 for the last component. A three dimensional index, including a dynamic int, must lie between -3 and 2 |
| `a + b` · `a - b` · `-a` | Component arithmetic. For addition and subtraction use matching dimensions and component types |
| `v * k` · `k * v` · `v / k` | Scale by a scalar. Integer division rounds down. Choose a floating vector for fractions |
| `a == b` · `a != b` | Compare all components and return one bool |

## Move partway to the destination

```mcfpp
func between(a: fvec3, b: fvec3, progress: float): fvec3 {
    return a + (b - a) * progress
}

@Run
func main() {
    var point = between(fvec3(0, 2, 0), fvec3(8, 6, 4), 0.25)
    print(point[0])
    print(point[1])
    print(point[2])
}
```

The point is `(2, 3, 1)`. Progress 0 gives the start and 1 gives the end. Read the components individually to drive a [display](./displays). Guard constructors and arithmetic with [`#if MC >= 26.3`](../minecraft-versions) for older targets. Earlier targets support a `list<int>` viewed `as vec3` with nonnegative constant indices.

## Interpolate between rotations

A `Quat` stores four floats in `x, y, z, w` order. `[0, 0, 0, 1]` is the identity rotation. `[0, 1, 0, 0]` is half a turn about Y.

```mcfpp api=mcfpp-reference
import mcfpp.math:*

@Run
func main() {
    var start: Quat = [0, 0, 0, 1]
    var end: Quat = [0, 1, 0, 0]
    var middle = start.slerp(end, 0.5)
    var path = start.prepareSlerp(end)
    var sample = path.at(0.5)
    print(middle.dot(sample))
}
```

Both samples represent roughly a quarter turn. Their dot product should be close to `1`. Use `slerp` for one sample and reuse `prepareSlerp` for many frames. The library normalizes the inputs, takes the shorter rotation and extrapolates outside 0 to 1. `normalized()` maps a zero vector to the identity rotation.
