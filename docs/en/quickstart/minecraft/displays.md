# Display entities and scheduling

Display entities show an item, block or text in the world. Their position is the origin for the model, which can move relative to that point. **Scheduling** determines which game tick runs the next update.

## Changing the height of an item display

This 26.3 example uses a fixed UUID to identify a single stone. The first call to `main` creates an item display holding that stone. Subsequent calls find the same entity and replay the movement.

```mcfpp api=mcfpp-reference
@Run
func main() {
    const id = UUID("0-0-0-0-1")
    const display = entityByUUID<ItemDisplay>(id)
    if !display.exists() {
        summon<ItemDisplay>(~ ~ ~, {item: {id: "minecraft:stone", count: 1}, UUID: id})
    } else if !display.checkType<ItemDisplay>() {
        print("Unexpected entity type")
        return
    }

    display.transform.y = 4.0
    tick { frame ->
        display.transform.y = (20 - frame) / 5.0
        return frame < 20
    }
}
```

`entityByUUID<ItemDisplay>` specifies the expected entity type. `exists()` checks whether the reference resolves. `checkType` verifies the kind of an existing entity. `const` fixes the reference and still allows property writes. `transform.y` changes the height of the model relative to its entity, leaving entity coordinates in place.

Frames 0, 10 and 20 set heights 4, 2 and 0. Frame 20 writes the final height before returning `false`, for 21 updates in all. At 20 ticks per second, the first and last frames are a second apart. [Example 07](../../examples/07-display-animation) replaces this linear motion with a bounce curve.

## Read and write display properties

Insert this snippet before `tick` above. It widens the model on the X axis. `tryRead` takes a snapshot of the current height and skips its callback if the entity has disappeared.

```mcfpp
display.transform.scale.x = 2.0
display.transform.y.tryRead { height ->
    print(height)
}
```

| Property | Use |
| --- | --- |
| `transform.x/y/z` · `transform.scale` | Translation and scale. Change a single component or assign a whole `DisplayVector3` to the scale |
| `transform.leftRotation` · `rightRotation` | Set a `DisplayQuaternion` or its `x/y/z/w` components |
| `interpolationDuration` · `startInterpolation` | Set the duration in ticks and trigger interpolation by writing `startInterpolation`. `teleportDuration` controls entity movement and orientation separately |
| `billboard` · `brightness` | Facing and brightness. `brightness = null` restores ambient light and clears the readable override |
| `viewRange` · `width` · `height` | View distance multiplier and culling bounds |
| `shadowRadius` · `shadowStrength` · `glowColorOverride` | Shadow and outline RGB. Use `-1` for the team color |

Use `item` and `itemDisplayMode` on `ItemDisplay`, and `blockState` on `BlockDisplay`. `TextDisplay` also exposes `text`, `lineWidth`, `alignment`, `textOpacity` (0 to 255), `background` (ARGB), `defaultBackground`, `shadow` and `seeThrough`. Import the [display enums](/en/api/reference/mcfpp.minecraft.entity.types#displaybillboard) with `import mcfpp.minecraft.entity:*`.

## Choose a scheduler

```mcfpp api=mcfpp-reference
@Run
func timers() {
    loop(10) { frame ->
        /say repeated-every-10-ticks
        return frame < 2
    }
    schedule(20) {
        /say after-20-ticks
    }
}
```

Run `/function hello:timers`. The loop broadcasts at ticks 10, 20 and 30. The one-time message also appears at tick 20.

| Method | First call | Subsequent calls |
| --- | --- | --- |
| `tick { ... }` · `tick(0)` · `tick(1)` | Next tick | Every tick until `false` |
| `tick(20)` | Tick 20 | Every tick |
| `loop(10)` | Tick 10 | Every 10 ticks, with a strictly positive interval |
| `schedule(20)` | Tick 20 | Once |
| `schedule(0)` | Immediately in the current context | Once |

Each registration creates a task with a nonnegative delay. Frames start at 0. Omit the parameter list to use `it`. Captured locals are read-only snapshots taken at registration. Delayed callbacks run in server context and resolve `@s` at execution time, so capture an entity reference as above. A delayed task registered inside another callback starts counting next round. Reloading the pack clears tasks.
