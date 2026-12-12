# 变量与类型

用 `var` 记录会变化的值，`const` 保存编译时已知的配置，需要游戏中的存储位置时使用 `external`。类型放在名称之后，初值能确定类型时可以省略。

```mcfpp
typealias int as Points

@Run
func main() {
    const limit = 10
    var lives: Points = 3
    var bonus = 2
    external score: int = 0
    lives += bonus
    if lives <= limit { score += lives }
    print(score)
}
```

`Points` 是 `int` 的别名。`bonus` 推断为 `int`。生命值从 3 增至 5，未超过 10，所以打印 `5`。`external` 要求生成真实的运行时读写。要与约定名称的计分板共享数据，用 [`ScoreRef`](./06references)。

## 选择类型

| 需要保存 | 类型 | 示例 |
| --- | --- | --- |
| 整数、浮点、条件 | `int` · `float` · `bool` | `42` · `1.5f` · `true` |
| 原生 NBT 数字 | `byte` · `short` · `long` · `double` | `1b` · `2s` · `3L` · `4.5d` |
| 普通文本、聊天组件 | `string` · `text` | `"hello"` · [`Text.of("hello")`](/zh/api/stdlib/text) |
| 有序或按键存储 | `list<int>` · `dict<int>` · `map<int>` | `[1, 2]` · `{ red: 1 }` · [Map](../05nbt/04map) |
| 结构和原始标签 | `{ x: int }` · `nbt` | `{ x: 3 }` |
| 目标与位置 | `selector` · `entity` · `pos3` | `@a` · `entityByName("Alex")` · `~ ~1 ~` |
| 位移 | `ivec3` · `fvec3` | [`ivec3(1, 0, 0)`](../minecraft/vectors) |
| 可选的数值 | `int?` | [`var delay: int? = null`](../advanced/nullable) |
| 行为 | `(int) -> int` | [`{ it * 2 }`](../04function/05lambda) |

`int` 可提升为 `float`。把小数转成整数或把 `short` 用于计算时，先用 [`toInt` 等转换函数](../advanced/conversions)。`as` 选择访问视图。要表示一个有名字的结构，用 [`data`](../06template/01define)。

## 初始化与复制

```mcfpp
@Run
func main() {
    const defaults = { lives: 3 }
    var player = defaults
    player.lives -= 1
    print(player.lives)
    print(defaults.lives)
}
```

输出 `2`、`3`。普通赋值复制值。`const` 要求完整的编译期初值，约束也覆盖字段和下标。复制到独立 `var` 后可修改普通字段。模板自身声明的常量字段仍受保护。

`var count` 缺少类型和初值，编译器无法推断。写成 `var count = 0`，或声明 `var count: int` 并在所有可达分支中赋值后再读取。需要表达缺失时，声明 `var count: int?`。

`object` 是公共上层类型，只能访问其声明的成员。`any` 在实际类型唯一已知时可使用该类型的操作，来源不确定时要显式选择视图。`nbt` 表示原始标签。需要区分有限的几种记录时，用[联合类型与守卫](../advanced/guards)。
