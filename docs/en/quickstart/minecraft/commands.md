# Standard commands and resource IDs

`mcfpp.minecraft.std` provides functions for vanilla commands. Combine slash commands, ordinary functions and commands that return results in one entry. Start with a broadcast.

```mcfpp api=mcfpp-reference
import mcfpp.minecraft.std:*

@Run
func main() {
    var sent = say("Round started")
    if sent.success {
        /tellraw @a {"text":"Ready","color":"green"}
    }
}
```

The function broadcasts `Round started`. On success it sends a green `Ready` to players. `CommandResult.success` indicates success. The meaning of the integer `result` depends on the command. Check the [function signature](/en/api/reference/mcfpp.minecraft.std) first. Call a function returning `void` as a statement.

## Give items to online players

```mcfpp api=mcfpp-reference
import mcfpp.minecraft.std:give
import mcfpp.minecraft.resource:Item

@Run
func main() {
    var prize: Item = { id: "minecraft:apple" }
    var issued = give(@a, prize, 2)
    if issued.success {
        print(issued.result)
    }
}
```

Try it with one player online and check for two more apples in the inventory. This `Item` comes from the resource namespace. `mcfpp.minecraft.entity:Item` is a dropped item entity template. Use an [import alias](../03namespace/01namespace) if you need both. Use [`@Resource`](../01project/06vanilla-resources) to annotate a string parameter with its resource kind.

## Find a function by task

| Task | Functions | Inputs to prepare |
| --- | --- | --- |
| Position and spawning | `tp` · `summon` · `spreadplayers` | [Target and position](./entities) |
| Regions | `clone` · `fillKeep` · `fillOutline` · `fillReplace` | [`Area`](/en/api/reference/mcfpp.minecraft.types) · [`BlockState`](/en/api/reference/mcfpp.minecraft.other.types) |
| Items and loot | `give` · `itemReplace` · `lootGive` · `lootSpawn` | [`Item` · `LootTable`](/en/api/reference/mcfpp.minecraft.resource.types) |
| Messages and titles | `say` · `tellraw` · `titleTitle` · `titleTimes` | [Text components](/en/api/stdlib/text) |
| Particles and audio | `particle` · `playsound` · `stopSound` | [Resource types](/en/api/reference/mcfpp.minecraft.resource.types) |
| Scores, teams and rules | `Scoreboard` · `GameRules` | [Game APIs](/en/api/stdlib/game) |

Parameters such as `p0` and `p1` indicate positional arguments. Find the function name, then choose an overload by type and argument count. The third argument to `give` is the count. Omit it to use the two argument overload. Use [commands and interpolation](../02base/05original-command) for commands without wrappers.
