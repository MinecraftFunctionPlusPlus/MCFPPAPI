# Structural types

::: tip When to read this
You can skip this topic when a parameter and its argument use the same [data template](../09template/01define-and-instantiate). These rules explain when two differently named templates with shared fields can be passed to the same function.
:::

MCFPP can match an object to a type by its fields. A function that needs integer fields `x` and `z` can accept any object with both fields. The object can come from a data template or an object literal such as `{ x: 3, z: 4 }`.

## List the fields a function needs

```mcfpp
data Position {
    var x: int
    var z: int
}

func distanceOnGrid(pos: Position): int {
    return pos.x + pos.z
}

func label(value: { name: string }): string {
    return value.name
}

@Run
func main() {
    var x = 3
    var z = 4
    var checkpoint = { x, z, name: "spawn" }
    var pos: Position = checkpoint
    print(distanceOnGrid(checkpoint))
    print(label(checkpoint))
    print(pos.x)
}
```

This prints `7`, `spawn`, and `3`, in that order. `{ x, z }` is shorthand for `{ x: x, z: z }`. The extra `name` field does not prevent `checkpoint` from passing to `distanceOnGrid`. The parameter of `label` lists its required field directly.

## Check whether an object matches

| Expected type | Example value | Result |
| --- | --- | --- |
| `{ x: int }` | `{ x: 3, z: 4 }` | Matches. The object has an integer `x`. |
| `{ x: int }` | `{ x: "3" }` | Fails. `x` is a string. |
| `{ x: int }` | `{ z: 4 }` | Fails. The object lacks `x`. |
| `{ x: int? }` | `{}` | Matches. `x` is optional. |
| `{ x: int? }` | `{ x: 0 }` | Matches. `x` is present and has value zero. |

Assignments, arguments, and return values follow the same checks. In the first example, `pos` exposes `x` and `z` through its declared type, `Position`. Read the name through `checkpoint.name`. See [Optional fields and union types](../09template/03sp-type) for access to optional fields.

## Require two sets of fields

`&` forms an intersection type. This function requires both `x` and `name` and can read both fields.

```mcfpp
func show(value: ({ x: int } & { name: string })) {
    print(value.name)
    print(value.x)
}

@Run
func main() {
    show({ x: 3, name: "spawn" })
}
```

An intersection can use template names, as in `(Position & Named)`. A shared field must satisfy both types. If one side requires an integer `id` and the other requires a string `id`, no object matches. If both sides make the field optional, the object can omit it.

Use [field inheritance](../09template/06inheritance) to declare a template with combined fields. Use a [union type](../09template/03sp-type) to accept one of several types.
