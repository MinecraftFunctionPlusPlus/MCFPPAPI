# 07 · Animate a bouncing display

`entityByUUID<ItemDisplay>` locates the display just summoned. It starts with a Y offset of 4. Each callback passes `(frame + 1) / 50.0` to `bounce` and writes the new height to `display.transform.y`. Frame 49 performs the final write before returning `false` to stop.

```mcfpp
    const display = entityByUUID<ItemDisplay>(UUID("0-0-0-0-49"))
    display.transform.y = 4.0
    tick { frame ->
        var progress = (frame + 1) / 50.0
        display.transform.y = (1.0 - bounce(progress)) * 4.0
        return frame < 49
    }
```

## The stone lands on update 50

`frame` starts at `0`, so progress goes from `1 / 50` on the first update to `50 / 50` on the last. The `bounceEndpoints` test checks that the curve starts at `0.0` and ends at `1.0`. The final height is therefore `(1.0 - 1.0) * 4.0`, or `0`. In IDEA, **Run (Render) → Play** beside `main` previews the fall and bounce.

The `timers` function in the same project illustrates two more ways to schedule work. Its `loop(10)` callback runs at indices 0, 1 and 2. Its `schedule(20)` callback runs once after 20 ticks.

These two DSB renders from the example use the same camera. Compare the display’s height with the stationary player on the right.

| Initial state | After 50 ticks |
| --- | --- |
| ![Display suspended above the player](../../assets/examples/animation-0.png) | ![Display has landed beside the player](../../assets/examples/animation-50.png) |

The in-game entry point is `/function showcase.animation:main`.

[Full source](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/07-display-animation/src/main/mcfpp/main.mcfpp) · [Tests](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/07-display-animation/src/test/mcfpp/animation_test.mcfpp)
