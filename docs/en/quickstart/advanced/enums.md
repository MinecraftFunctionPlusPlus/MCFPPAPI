---
lastUpdated: true
---

# Enumerations

A game round can be waiting, running, or finished. Declaring these states as an `enum` lets the compiler check that a function expecting a `RoundState` receives one of those states.

```mcfpp
enum RoundState { waiting, running=5b, finished }

func nextRound(state: RoundState): RoundState {
    if (state == RoundState.waiting) { return RoundState.running }
    return RoundState.finished
}

@Run
func main() {
    var state: RoundState = RoundState.waiting
    state = nextRound(state)
    print(state.identifier)
    print(state.value)
}
```

This prints `running` followed by `1`. The full member name is `RoundState.running`. You can write `running` when a variable declaration, function parameter, return type, or comparison supplies the expected enum type. Values of the same enum support `==` and `!=` and can be stored in a `list<RoundState>`. Each enum has its own type, even if two enums use the same member names and bindings.

When `mcfpp build` exports a `.mclib`, the current CLI can report `Unbound author-environment value` for a shorthand member in a function body. Use the full member name there, as in `RoundState.waiting` above.

## Read-only member properties

| Expression | Type | Result |
| --- | --- | --- |
| `RoundState.running.value` | `int` | `1`, its zero-based position in the declaration |
| `RoundState.running.identifier` | `string` | `"running"`, its declared name |
| `RoundState.running.data` | `nbt` | `5b`, its declared byte tag |

Omitting `=` binds the member to its name, so `RoundState.waiting.data` is the string `"waiting"`. Member names and NBT bindings must each be unique within an enum. Numbers compare by exact value, so `5b`, `5`, and `5.0d` conflict. Compounds must have the same keys and values in any key order. Lists compare element by element in order. The same numeric rule applies inside both.

## Exchange a state with a vanilla datapack

```mcfpp
enum RoundState { waiting, running=5b, finished }

@Run
func main() {
    /data modify storage showcase:references roundInput set value 5
    var input = nbtStorageRef<RoundState>("showcase:references", "roundInput")
    var output = nbtStorageRef<RoundState>("showcase:references", "roundOutput")
    input.tryRead { state ->
        output.set(state)
        print(state.identifier)
    }
}
```

The `NBTRef<RoundState>` reads the integer `5` from storage, finds `running`, and writes its declared byte tag `5b`. Run `/data get storage showcase:references roundOutput` in game to inspect the tag. If the input is `99` or the path is missing, `tryRead` returns `false` and skips the callback, preserving the previous output.

In IDEA or an editor using the MCFPP language server, type `RoundState.` to complete a member or `state.` inside the callback to complete a read-only property. Go to Definition on a shorthand member opens its enum declaration. [Runnable example and source tests](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/tree/master/05-score-nbt)

## Migrate old data

Older compilers stored members without explicit bindings as the integer `0`. Recompile old `.mclib` files that contain duplicate bindings from source. Where several members shared `0` in saved world data, use the storage location or other game state to determine which member it represented.
