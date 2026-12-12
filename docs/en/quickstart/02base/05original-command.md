---
lastUpdated: true
---

# Native commands and interpolation

Start a line with `/` to insert a Minecraft command. The generated datapack contains the command body.

```mcfpp
@Run
func main() {
    /say Hello from MCFPP
    /give @s minecraft:stone 1
}
```

When a player calls this function, it broadcasts `Hello from MCFPP` and gives the player one stone. The selector `@s` refers to the executor, which depends on the [execution context](../minecraft/entities).

Use one line for each native command. Quotes, JSON and NBT keep their Minecraft command meaning.

## Insert a value

Use `${expression}` to insert a value into a command. This is called **interpolation**.

```mcfpp
@Run
func main() {
    const block = "minecraft:gold_block"
    /setblock ~ ~-1 ~ ${block}
}
```

The compiler knows `block` at build time, so it emits `setblock ~ ~-1 ~ minecraft:gold_block`. The coordinates `~ ~-1 ~` specify one block below the execution position. At a player's position, this replaces the block under their feet with gold.

::: details Interpolation and Minecraft function macros
The compiler can write known values directly into commands. Runtime values may use Minecraft function macros, depending on the target version and command interface. [Standard commands](../minecraft/commands) provide typed arguments and command results.
:::

## Reuse commands through a function

Place a fixed command in an ordinary function to call it from several locations:

```mcfpp
func announce() {
    /say Ready
}

@Run
func main() {
    announce()
}
```

Each call to `announce()` broadcasts `Ready`. To generate commands in Kotlin, see [MNI command generation](../11mni/05access).

## Line breaks and division

A single `/` at the start of a line means a command. For a division across lines, place the operator on the preceding line:

```mcfpp
@Run
func main() {
    var count = 12 /
        3
    print(count)
}
```

## Write several commands in a block

Between `/{` and a closing `}` on its own line, write one Minecraft command per line without the leading slash. Use `${points}` to read the surrounding MCFPP variable.

```mcfpp
@Run
func main() {
    var points = 25
    /{
        scoreboard objectives add showcase_text dummy
        scoreboard players set #points showcase_text ${points}
        execute if score #points showcase_text matches 25 run say text-command-demo
    }
}
```

The `#points` score on `showcase_text` becomes `25` and `text-command-demo` appears in chat. [See example 04](/en/examples/04-text-commands)
