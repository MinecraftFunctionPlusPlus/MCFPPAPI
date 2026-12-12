# Entity templates

Use `entity` to define a type you can summon. This example gives each block display its own counter.

## Define and summon an entity

```mcfpp api=mcfpp-lang,mcfpp-stdlib symbols=mcfpp.lang:nbt.merge,mcfpp.lang:print
import mcfpp.minecraft.entity:*

func stoneData(n: nbt): nbt {
    var defaults: nbt = {block_state: {Name: "minecraft:stone"}}
    return defaults.merge(n)
}

entity StoneDisplay: BlockDisplay {
    var initialCount: int = 10
    entity var count: int = initialCount

    constructor(n: nbt): BlockDisplay(stoneData(n))

    entity func consume() {
        this.count -= 1
    }
}

@Run
func main() {
    var template = StoneDisplay({data: {example: 1}})
    template.initialCount = 20
    var first = template.summon({})
    var second = template.summon({block_state: {Name: "minecraft:granite"}})
    first.consume()
    print(first.count)
    print(second.count)
}
```

Build for Minecraft 26.3 and run `main`. A stone display and a granite display appear. The two calls to `print` report `19` and `20`.

`StoneDisplay(...)` creates the template. The constructor passes the NBT from `stoneData(n)` to `BlockDisplay`. The example then changes `initialCount` to `20`. Each call to `summon` uses the current `initialCount` for the new entity's `count`. `first.consume()` changes the first entity only.

## Access members

| Declaration | Access through | Purpose |
| --- | --- | --- |
| `var`, `const` | The template, such as `template.initialCount` | Store settings for future summons |
| `func` | The template, such as `template.summon({})` | Prepare settings or summon an entity |
| `entity var`, `entity const` | A reference, such as `first.count` | Store data in the entity's `data` NBT |
| `entity func` | A reference, such as `first.consume()` | Run a method as the entity |

In an `entity func`, `this` is the entity reference. The call changes the executor and uses the caller's position, rotation, and dimension. See [Entities and execution contexts](./entities) to run at the entity's location. An entity template has one parent. Some entity types, such as `Player`, cannot be summoned.

## Set the default NBT

`stoneData` merges the supplied NBT into the template's defaults. The value on the right takes precedence when keys match. When both values are compounds, `merge` also merges their fields.

`summon({})` uses the settings in the template. Pass NBT to `summon` to change the settings for one entity, as in the granite example. The call copies the settings, initializes the entity fields, and then merges the supplied NBT. For extra steps, define a template method and call `this.summon(...)` inside it.

## Save or restore a reference

`summon` returns an `EntityRef<StoneDisplay>` that stores the entity's UUID. You can pass the reference to a function, assign it to another variable, or capture it in a [scheduled callback](./displays). It continues to refer to the same entity. Use `exists()` to check if the entity is present. If you have its UUID, use `entityByUUID<StoneDisplay>(id)` to obtain a reference and `checkType<StoneDisplay>()` to check the actual type.
