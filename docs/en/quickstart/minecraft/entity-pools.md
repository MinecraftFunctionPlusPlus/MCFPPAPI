# Entity task pools

::: tip When to read this
For a single delayed action, [`schedule`](./displays) is enough. Pools help when many entities have independent timers that need to be found or cancelled separately.
:::

Give each participant its own countdown. Every registration creates a separate task, so one entity can have several running at once. Completing a task releases its slot and leaves the entity in the world. Use Minecraft Java **26.2 or 26.3**.

## Tag nearby zombies after 20 ticks

Replace `main.mcfpp` in the `hello` project. This example places the carrier at `0 300 0` in the overworld. Choose absolute coordinates in a chunk that stays loaded. `Zombie` is the target [entity template](./entity-templates) and each task has its own `Timer` data.

```mcfpp api=mcfpp-reference
import mcfpp.minecraft.entity:*

const timers = entityPool<Zombie, Timer>("hello:timers")

data Timer {
    var left: int
}

@Load
func setup() {
    timers.init({ id: "minecraft:overworld" }, 0 300 0)
}

@Run
func main() {
    @s.withEntityCtx { ctx ->
        var result = timers.add(ctx, { left: 20 })
        var handle = result.handle ?: return
        timers.withEntry(handle) { entry ->
            print(entry.state.left)
        }
    }
}

@Tick
func advance() {
    timers.forEach { entry ->
        entry.state.left -= 1
        if entry.state.left > 0 { return }
        entry.withTarget { zombie ->
            zombie.addTag("hello.ready")
        }
        entry.remove()
    }
}
```

Run `/reload` near the carrier. With a zombie within ten blocks, run this command. The outer `execute as` selects each zombie in turn. Inside the function, `@s` is the entity to register.

```mcfunction
execute as @e[type=minecraft:zombie,distance=..10] run function hello:main
```

Each successful registration prints `20`. After 20 game ticks use `/tag @e[type=minecraft:zombie,distance=..10] list` to check targets still nearby for `hello.ready`. If nothing prints, check the carrier chunk and the selector first.

## Register, look up and cancel

- `entityPool<T, S>(id)` requires a compile time ID. It determines the carrier UUID and objective names. `init` creates or reopens the pool.
- `add` accepts an `EntityRef<T>` or the current `EntityContext`. Failure leaves `result.handle` absent. Save a `PoolHandle` to edit a task with `withEntry(handle)` or cancel it with `remove(handle)`.
- A handle identifies a slot. Slots can be reused immediately and an old handle then points to the new task. Discard saved handles after cancellation.
- Each `forEach` activates pending tasks first. New registrations inside a callback join the next traversal, even if it starts in the same tick. `return` exits the current callback.

## Check whether the target is still available

Insert this at the start of the `forEach` body to finish early when the target is unavailable.

```mcfpp api=mcfpp-reference
var answer = entry.queryTarget { zombie -> 1 }
if answer.value == null {
    entry.remove()
    return
}
```

`queryTarget` stores the callback result in `value` and omits it if the target is unavailable. `withTarget` reports whether it ran. Both change the executor and inherit the caller’s position. Callback arguments are valid during the call. Keep a handle or a value snapshot across ticks.

`entry.state.left -= 1` updates a score directly. Integer fields at fixed paths use slot scores. An absent optional integer has no score. Dynamic collections and other data use NBT. Reading the whole `entry.state` produces a snapshot. See the [complete project](https://github.com/MinecraftFunctionPlusPlus/MCFPP/tree/v0.2.0/examples/stdlib/guard-ai).
