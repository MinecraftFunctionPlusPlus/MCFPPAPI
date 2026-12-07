---
lastUpdated: true
---

# API 参考

## MCFPP 标准库

[浏览标准库参考](./reference/)可以按命名空间查找函数和重载。下面的指南提供完整调用示例。

| API | 用途 |
| --- | --- |
| [文本组件](./stdlib/text) | 设置颜色、显示译文和添加点击动作 |
| [计分板、队伍与游戏时间](./stdlib/game) | 创建计分项、管理队伍、换算游戏刻和取随机数 |
| [列表](../quickstart/05nbt/02list)与[字典](../quickstart/05nbt/03dict) | 添加、删除和查找元素 |
| [数学函数](../quickstart/minecraft/math) | 开方、取整、插值和计算三角函数 |
| [实体模板](../quickstart/minecraft/entity-templates) | 生成实体并保存引用 |

## Kotlin MNI

用 Kotlin 编写 MNI 函数和宏。Java 代码也可以调用生成的 JVM 方法。创建工程的步骤见 [Kotlin MNI 工程](../quickstart/09mni/01mni-framework)。

| API | 用途 |
| --- | --- |
| [Kotlin DSL](./kotlin-dsl) | quote、表达式、位置写入、控制流、调用和上下文 |
| [MNIMacro](./annotation/mnimacro) | 结构化宏入口与参数模式 |
| [MNIFunction](./annotation/mnifunction) | 原生入口、编译器值与返回包装 |
| [MNIAccessor](./annotation/mniaccessor) / [MNIMutator](./annotation/mnimutator) | 原生属性读写 |
| [MNIMember](./annotation/mnimember) | 成员元数据 |
| [InsertCommand](./annotation/insertcommand) / [Command](./class/command) | 原生命令构造接口 |

宏通过 `top.mcfpp.mni.api` 中的 `MacroContext`、`Value<T>`、`Expr<T>` 和 `Block` 生成代码。原生函数使用 `Var` 子类、`ValueWrapper` 或 `NativeCallContext` 读写编译器里的值。

当前宏 API 版本为 `ApiVersion.VERSION = "0.2.0-experimental"`，与编译器发行版本独立。provider 可以通过 `ApiVersion.isCompatibleWith("0.2")` 自检。

完整示例见 [宏教程](/zh/quickstart/mni-macros/overview)，公开地址值见 [宏参数](/zh/quickstart/mni-macros/parameters)。
