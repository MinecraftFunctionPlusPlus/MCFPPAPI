# 变量与类型

变量给一个值起名字。比如游戏里的一次得分，在计算奖励时可以叫 `score`。后面的代码通过这个名字读取或更新它。

```mcfpp
@Run
func main() {
    var score = 3
    print(score)
    score = score + 2
    print(score)
}
```

第一行 `var score = 3` 创建变量并给它初值 `3`。第一次 `print` 读到的就是这个初值。

`score = score + 2` 是一次**赋值**。先用旧值计算右侧的 `3 + 2`，再把结果存回左侧的 `score`。第二次 `print` 就会读到 `5`。更新已有变量时直接写变量名。

## 类型说明变量能保存什么

`3` 是整数，所以编译器知道 `score` 的类型是 `int`。这叫**类型推断**。也可以把类型写在名称后的冒号右边，如 `var score: int = 3`。两种写法声明的变量具有相同的类型。

| 用途 | 类型 | 初值示例 |
| --- | --- | --- |
| 数量、分数 | `int` | `3` |
| 高度、速度 | `float` | `1.5f` |
| 条件是否成立 | `bool` | `true`、`false` |
| 名字、消息 | `string` | `"Alex"` |

类型会限制可用的操作。`3 + 2` 是加法，`"3" + "2"` 则把两段文字拼成 `"32"`。双引号里的数字也属于字符串。

## 可变的值与固定的值

```mcfpp
@Run
func main() {
    const bonus = 2
    var score = 3
    score += bonus
    print(score)
}
```

每次加分的数量是固定的，`bonus` 用 `const` 声明。`const` 的初值在编译时就要能确定，之后不能重新赋值。总分会变，`score` 用 `var` 声明。`score += bonus` 等同于 `score = score + bonus`。

变量也可以先声明类型，再在稍后的代码中赋值。比如 `var count: int` 在读取前必须已经赋值。如果有多个[条件分支](./03logic-statements)，每条能到达读取位置的路径都要满足这一要求。只写 `var count` 会缺少推断类型的信息。

## 赋值与复制

普通赋值会复制值。即使一个值包含多个字段，修改副本的普通字段也只影响这份副本。下面的 `lives` 是一条记录中的字段，点号表示读取或写入该字段。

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

输出依次为 `2` 和 `3`。`defaults` 用 `const` 声明，保护范围包括它的字段和下标。`player` 是一份独立的副本。如果[数据模板](../06template/01define)本身把某个字段声明为常量，副本中的这个字段也受保护。

## 其他声明与类型

::: details 类型别名和运行时存储：typealias、external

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

`typealias int as Points` 给 `int` 取了另一个名字。`lives` 从 `3` 增至 `5`，没有超过上限，`score` 因而得到 `5`。

普通变量的某些计算可以在构建时完成。`external` 要求对变量生成实际的运行时读写。要访问已有的记分项和分数持有者，使用 [`ScoreRef`](./06references)。

:::

::: details 游戏数据、集合与函数类型速查

| 用途 | 类型 | 示例 |
| --- | --- | --- |
| 原生 NBT 数字 | `byte` · `short` · `long` · `double` | `1b` · `2s` · `3L` · `4.5d` |
| 聊天组件 | `text` | [`Text.of("hello")`](/zh/api/stdlib/text) |
| 按顺序或按键存储 | `list<int>` · `dict<int>` · `map<int>` | [列表](../05nbt/02list) · [字典](../05nbt/03dict) · [Map](../05nbt/04map) |
| 结构和原始标签 | `{ x: int }` · `nbt` | `{ x: 3 }` |
| 目标与位置 | `selector` · `entity` · `pos3` | `@a` · `entityByName("Alex")` · `~ ~1 ~` |
| 位移 | `ivec3` · `fvec3` | [`ivec3(1, 0, 0)`](../minecraft/vectors) |
| 可缺失的数值 | `int?` | [`var delay: int? = null`](../advanced/nullable) |
| 可调用的行为 | `(int) -> int` | [`{ it * 2 }`](../04function/05lambda) |

`int` 可提升为 `float`。将小数转成整数或把 `short` 用于运算时，先用 [`toInt` 等转换函数](../advanced/conversions)。`as` 选择类型视图。

`object` 是公共上层类型，只能访问其声明的成员。`any` 在实际类型唯一已知时可使用该类型的操作，来源不确定时要显式选择视图。`nbt` 表示原始标签。几种已知记录之间的选择见[联合类型与守卫](../advanced/guards)。

:::
