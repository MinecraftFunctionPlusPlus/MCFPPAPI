# 向量与四元数

::: tip 位移和旋转可以分开读
只想指定“当前位置上方一格”时，命令里的 `~ ~1 ~` 就够了。计算两点之间的位移时用向量，处理朝向之间的平滑过渡时再看最后的四元数。
:::

命令中的位置 `pos3` 描述目的地。位移向量则描述从起点出发，沿各个轴需要移动多少格。以下运算使用 Minecraft 26.3，对应 `mcfpp.toml` 顶层的 `version = "26.3"`。

## 从起点算到终点

起点和终点同高，沿 X 轴相差 3 格，沿 Z 轴相差 4 格。终点减去起点，就得到位移 `(3, 0, 4)`。

```mcfpp api=mcfpp-reference
@Run
func main() {
    var start = ivec3(10, 64, 20)
    var finish: vec3 = [13, 64, 24]
    var delta = finish - start
    print(delta[0])
    print(delta[-1])
    print(delta.length())
    delta[1] = 2
    print((start + delta) == finish)
}
```

先读到 `3` 和 `4`。`length()` 返回欧氏长度 `5.0`，结果类型为 `float`。改写 Y 分量后终点高出两格，所以比较结果是 `false`。

| 写法 | 规则 |
| --- | --- |
| `ivec3(1, 2, 3)` · `vec3(1, 2, 3)` | 同一个整数向量类型。后缀是正整数维数，构造时按位置传足分量 |
| `fvec2(3, 4.5)` | 浮点向量，整数分量提升到 float |
| `v[i]` · `v[-1]` | 从 0 开始。最后一项也可用 -1，三维下标范围为 -3 到 2。动态 int 下标也要落在范围内 |
| `a + b` · `a - b` · `-a` | 按分量计算，加减要求两个向量的维数和分量类型一致 |
| `v * k` · `k * v` · `v / k` | 按标量缩放。整数除法向下取整，保留小数时选浮点向量 |
| `a == b` · `a != b` | 比较所有分量，返回一个 bool |

## 按比例移动

```mcfpp
func between(a: fvec3, b: fvec3, progress: float): fvec3 {
    return a + (b - a) * progress
}

@Run
func main() {
    var point = between(fvec3(0, 2, 0), fvec3(8, 6, 4), 0.25)
    print(point[0])
    print(point[1])
    print(point[2])
}
```

结果为 `(2, 3, 1)`。`progress` 取 0 得到起点，取 1 得到终点。把结果用于[展示实体](./displays)时，可分别读取三个分量。要兼容旧目标，用 [`#if MC >= 26.3`](../minecraft-versions) 选择构造和运算代码。旧目标可用 `list<int>` 的 `as vec3` 视图和非负常量下标。

## 在两种朝向之间旋转

四元数 `Quat` 按 `x, y, z, w` 保存四个浮点分量。`[0, 0, 0, 1]` 表示不旋转，`[0, 1, 0, 0]` 表示绕 Y 轴转半圈。

```mcfpp api=mcfpp-reference
import mcfpp.math:*

@Run
func main() {
    var start: Quat = [0, 0, 0, 1]
    var end: Quat = [0, 1, 0, 0]
    var middle = start.slerp(end, 0.5)
    var path = start.prepareSlerp(end)
    var sample = path.at(0.5)
    print(middle.dot(sample))
}
```

两次计算都得到约四分之一圈，单位四元数的点积应接近 `1`。只取一次用 `slerp`，逐帧取样时复用 `prepareSlerp` 的结果。库先归一化，沿较短的旋转路径插值，进度超出 0 到 1 时会外插。`normalized()` 遇到零向量返回单位旋转。
