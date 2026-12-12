---
lastUpdated: true
---

# Entities and execution contexts

The outcome of a command depends on who executes it and where. For example, `/give @s minecraft:stone 1` depends on the executor, while `/setblock ~ ~-1 ~ minecraft:gold_block` depends on the execution position. This information is part of the **execution context**.

## Selecting a target

The selector `@a` targets all players. The selector `@s` targets the current executor. A name or UUID can also identify a specific target. To summon an entity with its own data, see [entity templates](./entity-templates).

```mcfpp api=mcfpp-reference
@Run
func main() {
    var players = @a
    var alex = entityByName("Alex")
    var known = entityByUUID("0-0-0-0-1")
    tp(players, 0 80 0)
}
```

Here `tp` uses `players`, so all players move to `0 80 0`. The other declarations show how to identify a player by name and an entity by a UUID with five hexadecimal groups. Targets resolve when used.

The next two methods each run a [callback](../04function/05lambda) once per target. They change different parts of the context.

## Execute at each target

`withPosCtx` invokes its callback once per target. It sets position, rotation, and dimension. The callback supplies a spatial context. Use an entity context when the operation requires a bound executor.

```mcfpp api=mcfpp-reference
@Run
func main() {
    @a.withPosCtx { ctx ->
        /particle minecraft:flame ~ ~1 ~ 0 0 0 0 1
    }
}
```

This function creates a particle at each player. `withPosCtx` preserves the caller's execution identity.

## Execute as each target

`withEntityCtx` changes the executor. It preserves the position at the call site.

```mcfpp api=mcfpp-reference
@Run
func main() {
    @a.withEntityCtx { ctx ->
        /say Hello
    }
}
```

Use `targets.forEachAt { ctx -> ... }` to execute as and at each target. In the callback, `@s` is the entity being visited. [Example 06](../../examples/06-entities-context) uses it to tag each of two entities.

## Follow entity relations

`onPassengers` selects direct passengers. Other relations include `onVehicle`, `onOrigin`, `onOwner`, `onController`, `onLeasher`, `onTarget`, and `onAttacker`. These relations require Minecraft 1.19.4 or later.

```mcfpp api=mcfpp-reference
@Run
func main() {
    @s.withPosCtx { origin ->
        origin.onPassengers { passenger ->
            tp(passenger.executor, origin.pos)
        }
    }
}
```

Run this function as an entity with passengers. It teleports direct passengers to `origin.pos`. The position includes its dimension, which `tp` also uses.

`ctx.executor` binds an entity identity for that callback. `ctx.pos` records its position and dimension. Use these values within the synchronous callback and synchronous functions that it calls. This keeps targets explicit during nested operations.

## Run a function that needs an executor

For a project with namespace `demo`, use:

```mcfunction
execute as @a at @s run function demo:main
```

This command calls `main` as each player at that player's position. Read [Native commands](../02base/05original-command) for more execution syntax.

## Declare a position requirement

```mcfpp api=mcfpp-reference
import mcfpp.lang:*

context(ctx: PosContext)
func atCheckpoint() {
    /say checkpoint
}

@Run
func main() {
    withPosCtx(~ ~1 ~) { space -> atCheckpoint() }
}
```

`context(ctx: PosContext)` is a call requirement. The synchronous callback of `withPosCtx` supplies `space`. A call to `atCheckpoint()` there resolves a compatible position context in the nearest scope. With multiple candidates, select one using `atCheckpoint(ctx = space)`. A function requiring `PosContext` can read `ctx.pos` and `ctx.dimension`. To read `ctx.executor`, require `EntityContext` or `EntityExecutionContext`.
