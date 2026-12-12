---
lastUpdated: true
---

# 文档注释

在声明前使用连续的 `///` 行书写 Markdown。IDEA 文档提示可以显示这些说明。

```mcfpp
/// # Reward calculation
/// Adds the configured bonus to a score.
///
/// - Input: the current score.
/// - Result: the score plus five.
func addBonus(score: int): int {
    return score + 5
}

@Run
func main() {
    print(addBonus(10))
}
```

`///` 后的一个空格用于分隔，之后的缩进和 Markdown 标记保留。可以使用标题、列表、粗体和行内代码。

为函数说明参数单位、边界和返回结果。为模板说明字段含义。为 MNI 函数分别说明 Kotlin 在编译时完成的工作和生成的游戏行为。

使用普通 `//` 注释解释某条实现语句。使用 `///` 说明对调用者有用的接口。

## 给参数和重载加说明

```mcfpp
/// 把两次得分相加。见 [total(int, int)]。
/// @param base 第一轮得分。
/// @param bonus 第二轮得分。
/// @return 两轮总分，未应用上限。
/// @since 1.0.0
func total(base: int, bonus: int): int {
    return base + bonus
}
```

在声明的注解之前写注释。正文之后从行首用 `@` 开始一个标签，续行归入当前标签。代码块中的 `@` 保留为代码。参数名与声明保持一致。用 `[Counter]` 引用类型，`[Counter.read()]` 引用方法，`[demo:Counter.read()]` 指定命名空间。重载用参数类型定位。无法唯一解析时保留文字并报告警告。

| 要记录的内容 | 标签 |
| --- | --- |
| 调用条件和结果 | `@param` · `@receiver` · `@return` · `@throws` |
| 数据模型与上下文 | `@property` · `@constructor` · `@base` · `@context` |
| 用法和其他声明 | `@sample` · `@see` |
| 版本、弃用和作者 | `@since` · `@version` · `@deprecated` · `@author` |

## 在代码块中查看 API 文档

将鼠标移到下面带点状下划线的名称上，可以查看从 MCFPP 声明导出的文档。点击名称可以固定卡片；键盘使用 Tab 选中名称，再按 Enter 打开、Esc 关闭。

普通 MCFPP 代码块会自动显示 `print`、类型转换、实体目标和引用地址等标准库 API 的卡片。自定义库需要导入其文档，并通过 `api=库名` 指定；只有已收录的声明会显示卡片。正文与参数、返回值、弃用说明均随页面语言切换。

```mcfpp api=example symbols=docs:Counter,docs:Counter.read,docs:identity,docs:oldRead
var counter = Counter()
var current = counter.read()
var score = identity(10)
var legacy = oldRead(score)
```

`identity` 的卡片同时列出整数和布尔重载；`oldRead` 的卡片显示弃用说明。这些说明来自显式 MCFPP 声明上的 `///`，普通函数、原生 MNI 函数和 MNI 宏共用同一种文档数据。

代码块通过名称查询已导出的 API 文档。同名声明会列为候选；这里没有执行调用点的类型推断。字符串、注释和原生命令文本中的相同名称不会触发卡片。

### 给文档网站接入自己的库

1. 在库工程中运行 `mcfpp doc --format json`。
2. 在 MCFPPAPI 仓库导入产物：`pnpm docs:api <库输出目录>/docs/docs.json my-library`。
3. 在 Markdown 围栏的语言后添加 `api=my-library`：

````md
```mcfpp api=my-library
// 使用库中的类型或函数
```
````

如需限定候选，可添加 `symbols=命名空间:类型,命名空间:类型.成员`；使用导出 JSON 中的声明 `id` 可以限定到一个具体重载。更新 JSON 后重新启动或构建网站。导入后，网站构建只需要 Node.js，浏览器无需加载编译器。

本文示例的源码位于 MCFPP 仓库的 `examples/documentation`。站点维护与重新生成步骤见仓库内的 `scripts/API-HOVERS.md`。

## 为自己的工程生成文档

```sh
mcfpp doc
mcfpp doc --format json --include-private --output api
mcfpp doc --format both --include-dependencies --output api
```

默认收录本工程的公开声明和 `protected` 成员。最后一条命令把已加载依赖的 API 也写到 `api/`。`--format` 可以指定 `html`、`json` 或 `both`。成功导出单一格式时，导出器会清理同一输出目录中的另一种旧生成文件。

`doc` 检查声明、类型、注解和继承。未完成的函数体实现可以稍后补齐，语法或声明错误会停止导出并保留上次成功的文档。用 `mcfpp build` 验证实现。

第一条命令默认生成 `build/docs/index.html` 和 `build/docs/docs.json`。打开 HTML 即可离线浏览和搜索。`--include-private` 会加入私有声明。`--output` 指定的相对路径从工程根目录计算。

`/// @param` 和 `/// @return` 记录函数接收什么、返回什么。IDE 的悬停提示和导出文档会读取同一份注释。[示例 11](../../examples/11-editor-tour) 展示了从其他文件调用函数时如何找到这些说明。
