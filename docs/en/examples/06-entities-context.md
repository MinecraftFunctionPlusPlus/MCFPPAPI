# 06 · Change one of two display entities

`StoneMarker` is a `BlockDisplay` entity template. Its `initialCount` supplies the initial `entity var count` for each summon. Each call returns its own `EntityRef<StoneMarker>`. The second summon also overrides the displayed block.

```mcfpp
/// 模板默认值、构造函数和 summon 生成类型化的实体引用。
func spawnFromTemplate() {
    cleanup()
    var template = StoneMarker({})
    template.initialCount = 20
    var first = template.summon({})
    var second = template.summon({block_state: {Name: "minecraft:granite"}})
    consumeAndReport(first, second)
}
```

## Counts and tags on each entity

Both entities start with a count of `20`. `consumeAndReport` calls `consume()` only on `first`, so `main` prints `19` followed by `20`.

`forEachAt` then visits all entities tagged `showcase_marker`. Each time, `@s` refers to the current entity, so both end up with the `showcase_visited` tag. The test checks the individual counts and the number of visited entities.

The in-game entry point is `/function showcase.entities:main`.

[Full source](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/06-entities-context/src/main/mcfpp/main.mcfpp) · [Tests](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/06-entities-context/src/test/mcfpp/entities_test.mcfpp)
