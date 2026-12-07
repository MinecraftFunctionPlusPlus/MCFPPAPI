---
lastUpdated: true
---

# 变量

`var` 声明可重新赋值的变量，类型写在名称后面。

```mcfpp
func main() {
    var lives: int = 3      // 显式声明类型
    var bonus = 2           // 隐式推断类型
    var missing             // [!code error] // 无法推断类型，报错
    const maxLives = 10
    external score: int = 0

    lives += bonus
    score += lives
    print(score)
}
```

## 常用类型

| 类型 | 用途 | 示例 |
| --- | --- | --- |
| `int` | 整数与计分板运算 | `42` |
| `float` | 浮点运算 | `1.5` |
| `bool` | 条件 | `true` |
| `string` | 字符串 | `"hello"` |
| `text` | Minecraft 聊天文本 | `"hello"` |
| `nbt` | 任意 NBT 数据 | `{count: 2}` |
| `list<T>` | 有序元素 | `[1, 2, 3]` |
| `dict<T>` | 字符串键和值 | `{red: 1, blue: 2}` |
| `map<T>` | 可列出键的映射 | 见 [Map](../05nbt/04map) |
| `entity` | 游戏实体 | 通过实体接口获取 |
| `selector` | Minecraft 选择器 | `@a` |

使用 [`data`](../06template/01define) 定义自己的字段类型。使用 [`ScoreRef` 与 `NBTRef<T>`](./06references) 保存游戏中数据的地址。

## const 与 external

`const` 允许一次赋值，适合配置值和固定的地址引用。`const` 变量一般不会进入游戏内部的运行时储存（比如计分板和nbt）中。

`external` 要求强制使用运行时存储。上例中的 `score` 即使初始值为 `0`，后续运算也按运行时值处理，不会进行常量折叠优化。