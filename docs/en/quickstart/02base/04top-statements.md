# File order, initialization and entry points

An entry point determines when a piece of code starts running. A function marked `@Run` can be called manually. Two more entry points handle work that runs automatically on load or during each game tick.

## A timer with three entry points

A timer needs initialization, counting and a way to read the count. The first happens when the pack loads, counting happens every game tick, and reading happens only on demand.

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

- `setup`, marked `@Load`, creates the `clock_demo` objective and sets `#time` to zero. The command `/reload` runs this function again and resets the timer.
- `advance`, marked `@Tick`, adds one each game tick, even when nobody is reading the count.
- `main`, marked `@Run`, displays `Ready` and reads the current count when someone runs `/function hello:main`.

## Top level statements

The declaration `var message = "Ready"` appears outside all functions. This makes it a **top level statement** that runs when the pack loads. Statements inside functions run when those functions are called.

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
