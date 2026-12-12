# Run, debug and preview

Open the directory containing `mcfpp.toml` with the [IDEA plugin](./03idea). Select JDK 25 in **Settings → Tools → MCFPP**. The bundled Datapack Sandbox (DSB) executes generated functions in a fresh local world.

## Trace a recursive call

```mcfpp
func total(n: int): int {
    if n <= 0 { return 0 }
    var rest = total(n - 1)
    return n + rest
}

@Run
func main() {
    external count: int = 3
    print(total(count))
}
```

1. Save this in `src/main/mcfpp/main.mcfpp`. Set a breakpoint on `var rest`. From the gutter next to `main` choose **Debug**.
2. At the first stop inspect `n`. It should be `3`. Choose **Step Into** to enter the next call. Switch between the two `total` frames and compare their values of `n`.
3. Break on `return n + rest` and resume. The innermost frame computes `1 + 0`, followed by `2 + 1` and `3 + 3`. Resume to print `6`.

Each launch starts a fresh world with breakpoints installed before load initialization. A gray breakpoint often indicates no runtime instruction on that line. Move it to an executable statement. Relaunch after edits to refresh the mapping. [Example 09](../../examples/09-tests-debugger) also shows lists and record fields.

## Choose what to inspect

| Task | CLI | Output |
| --- | --- | --- |
| Run | `mcfpp build --run-info` | Regular pack and `build/mcfpp.run.json` |
| Debug | `mcfpp build --debug-info` | Debug pack and `build/debug/mcfpp.debug.json` |
| Run (Render) | `mcfpp build --render-info` | Optimized pack and `build/preview/mcfpp.render.json` |
| Test | `mcfpp test` | [Case results and logs](./07source-tests) |

The `build` commands prepare artifacts. A debugger exchanges DAP messages through `mcfpp debug --stdio` and uses the mapping to relate stops, variables and stack frames to the source. Compile test entries with `mcfpp test --debug-info` or `mcfpp test --render-info`.

## Preview a display

Open [example 07](../../examples/07-display-animation) and choose **Run (Render)** next to the entry. A regular entry starts paused. Choose **Play** to advance ticks. To see game textures, configure the client JAR, assets and extra resource packs in the plugin settings. Otherwise the sandbox uses substitute models. Test previews play automatically. Check the test tree for assertions and teardown results.
