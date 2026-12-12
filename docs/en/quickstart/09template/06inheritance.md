---
lastUpdated: true
---

# Field inheritance

`Marker: Position, Named` combines the fields of both parents. A `Marker` stores `x`, `y`, `name` and its local `active` field together. Access a field directly on the marker.

```mcfpp
data Position { var x: int; var y: int }
data Named { var name: string }
data Marker: Position, Named {
    var active: bool
    new(x: int, y: int, name: string) {
        return { x, y, name, active: true }
    }
}

func label(value: { name: string }): string { return value.name }

@Run
func main() {
    var marker = Marker.new(3, 4, "spawn")
    print(label(marker))
}
```

`label` needs a `string` field named `name`. This example prints `spawn`. See [Structural types](../advanced/structural-types) for the field checks used in arguments, assignments, and return values.

## Combining parents

In a type position, `(Position & Named)` requires the fields of both templates. If two parents declare the same field, its value must satisfy both types. A required field constrained to both `int` and `string` has type `never`, so no object can satisfy the intersection.

Return a complete value, including the required parent fields, from a child factory. To reuse a parent factory, call `Parent.new(...)` and copy the resulting fields into the child value. Put shared operations in functions with the fields they need, such as `label` above. See [Entity templates](../minecraft/entity-templates) for entity constructors.
