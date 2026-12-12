# 结构类型

::: tip 可以稍后阅读
如果形参和实参都使用同一个[数据模板](../06template/01define)，可以先跳过本页。当两个模板的名字不同，却有一些相同的字段时，这里的规则能说明它们能否传给同一个函数。
:::

MCFPP 可以根据字段判断一个对象能用在哪里。函数若只需要 `x` 和 `z`，就可以接收任何同时拥有这两个整数字段的对象。对象可以来自数据模板，也可以直接写成 `{ x: 3, z: 4 }`。这种按字段匹配的规则叫作结构类型。

## 写出函数需要的字段

```mcfpp
data Position {
    var x: int
    var z: int
}

func distanceOnGrid(pos: Position): int {
    return pos.x + pos.z
}

func label(value: { name: string }): string {
    return value.name
}

@Run
func main() {
    var x = 3
    var z = 4
    var checkpoint = { x, z, name: "spawn" }
    var pos: Position = checkpoint
    print(distanceOnGrid(checkpoint))
    print(label(checkpoint))
    print(pos.x)
}
```

这段代码依次打印 `7`、`spawn` 和 `3`。`{ x, z }` 是 `{ x: x, z: z }` 的简写。`checkpoint` 多出的 `name` 字段不影响它传给 `distanceOnGrid`。`label` 的参数直接列出所需字段，省去了单独声明数据模板的步骤。

## 检查一个对象是否匹配

| 目标类型 | 传入的值 | 匹配结果 |
| --- | --- | --- |
| `{ x: int }` | `{ x: 3, z: 4 }` | 有必需的整数字段 `x` |
| `{ x: int }` | `{ x: "3" }` ✗ | `x` 是字符串 |
| `{ x: int }` | `{ z: 4 }` ✗ | 缺少 `x` |
| `{ x: int? }` | `{}` | `x` 可以省略 |
| `{ x: int? }` | `{ x: 0 }` | `x` 存在，值为零 |

赋值、传参和返回值都按目标类型检查字段。上例把 `checkpoint` 赋给 `pos` 后，`pos` 按 `Position` 提供 `x` 和 `z`。继续用 `checkpoint.name` 访问名字。可选字段的读法见[可选字段与联合类型](../06template/04sp-type)。

## 同时满足两组字段要求

`&` 表示交叉类型。下面的函数要求参数同时具有 `x` 和 `name`，因此可以直接使用两个字段。

```mcfpp
func show(value: ({ x: int } & { name: string })) {
    print(value.name)
    print(value.x)
}

@Run
func main() {
    show({ x: 3, name: "spawn" })
}
```

`&` 两边也可以写模板名，例如 `(Position & Named)`。同名字段要同时满足两边的类型。如果两边都要求 `id`，一边是 `int`，另一边是 `string`，就没有能传入的对象。若字段可以省略，省略后仍可能满足交叉类型。

需要声明一个带这些字段的模板时，使用[字段继承](../06template/07inheritance)。需要从几种类型中选一种时，使用[联合类型](../06template/04sp-type)。
