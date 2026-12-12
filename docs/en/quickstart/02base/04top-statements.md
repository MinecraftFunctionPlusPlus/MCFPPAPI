# File order, initialization and entry points

Decide when code should run. `/reload` runs initialization again. Tick logic keeps running. Players, command blocks or other functions can call a manual entry point.

```mcfpp
namespace hello

var message = "Ready"

@Load
func setup() {
    /scoreboard objectives add clock_demo dummy
    /scoreboard players set #time clock_demo 0
}

@Tick
func advance() {
    /scoreboard players add #time clock_demo 1
}

@Run
func main() {
    print(message)
    /scoreboard players get #time clock_demo
}
```

Install the pack, run `/reload` and call `/function hello:main` twice. Each call displays `Ready`. Inspect the growing count with `/scoreboard players get #time clock_demo`. Reloading runs `setup` and resets the counter. To keep progress across reloads, avoid resetting it every time.

| Location or annotation | When it runs |
| --- | --- |
| Top level statement | Runs during load. Useful for initializing variables shared within the file |
| `@Load` | Calls a named function through `minecraft:load` |
| `@Tick` | Calls a function each game tick through `minecraft:tick` |
| `@Run` | Keeps a manual entry. Naming a function `main` alone does not register it |
| `@Test` | Discovered and executed by [source tests](../01project/07source-tests) |

## Order within a file

Write `namespace`, `import`, `typealias`, top level statements and finally functions or templates. Each part is optional. Statements can call functions declared later. Separate statements by newlines or use a semicolon between statements on the same line.

```mcfpp
namespace hello
import mcfpp.lang:*
typealias int as Points

var initial: Points = 3
announce(initial)

func announce(value: Points) {
    print(value)
}
```

Load calls `announce` and prints `3`. The linker follows entry points and references from vanilla resources to retain required functions. Use [`entrypoints`](../01project/06vanilla-resources) for stable IDs called by advancements, tags or `schedule`. See [`tick`, `loop` and `schedule`](../minecraft/displays) for temporary tasks.
