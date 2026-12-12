---
lastUpdated: true
---

# 数学函数

导入 `mcfpp.math:*` 后，可以开方、取整和计算三角函数。下面用 `lerp` 找出从 `0` 到 `8` 的四分之一处。

```mcfpp api=mcfpp-lang,mcfpp-stdlib
import mcfpp.math:*

@Run
func main() {
    print(isqrt(26))
    print(floorMod(-1, 4))
    print(lerp(0.0, 8.0, 0.25))
}
```

`isqrt(26)` 得到 `5`。`floorMod(-1, 4)` 得到 `3`，可以让索引在 `0` 到 `3` 之间循环。`lerp` 按 `a + (b - a) * t` 得到 `2.0`。`t` 小于 `0` 或大于 `1` 时，结果沿直线延伸到两端以外。

## 限制数值大小并计算方向

```mcfpp api=mcfpp-lang,mcfpp-stdlib symbols=mcfpp.math:clamp,mcfpp.math:sinCos,mcfpp.lang:print
import mcfpp.math:*

@Run
func main() {
    print(clamp(120, 0, 100))
    var direction = sinCos(0.0)
    print(direction.sin)
    print(direction.cos)
}
```

`clamp` 把 `120` 限制为 `100`。`sinCos` 同时返回正弦和余弦。这里分别是 `0.0` 和 `1.0`。三角函数的角度单位是弧度。手头是角度值时，先用 `toRadians` 换算。

| 想计算的结果 | 函数 |
| --- | --- |
| 绝对值、较小值或较大值 | `abs(x)`、`min(x, y)`、`max(x, y)` |
| 向下、向上、向零取整 | `floor(x)`、`ceil(x)`、`trunc(x)` |
| 平方、平方根或立方根 | `square(x)`、`sqrt(x)`、`cbrt(x)` |
| 按坐标计算方向角 | `atan2(y, x)`，返回弧度 |

两个参数都是 `float` 的 `pow` 需要 Minecraft 26.3。数学函数的结果可以存入 `var`。
