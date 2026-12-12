---
prev: false
---

# MCFPP 开发指南

MCFPP 是一门用来编写 Minecraft Java 版数据包的语言。熟悉的原版命令可以直接写在源码里。需要根据分数发放奖励、统计一组数据，或让几个地方共用同一段逻辑时，可以用变量、条件和函数来组织这些命令。

## 从源码到游戏

```mcfpp
@Run
func main() {
    /say Welcome
}
```

这里定义了一个叫 `main` 的函数。花括号里的内容决定调用它时会发生什么。`@Run` 把这个函数标为可以手动调用的入口。

**构建时**，MCFPP 读取 `.mcfpp` 源文件，把函数翻译成 Minecraft 能执行的命令，并生成数据包。

**运行时**，Minecraft 加载数据包。假设工程名和命名空间都是 `hello`，玩家执行 `/function hello:main` 时，游戏才会广播 `Welcome`。这也解释了为什么修改源码后，需要重新构建并更新世界里的数据包。

## 阅读指南

[创建与运行数据包](./01project/01create-project)介绍安装、工程目录和游戏中的调用方式。只想了解语法时，可以直接从[变量与类型](./02base/01variables)开始。每段带有 `main` 的示例都可以单独阅读。

- **理解一段程序**　[表达式](./02base/expressions)计算值，[条件与循环](./02base/03logic-statements)决定哪些语句会执行，[函数](./04function/01define-and-call)把一段逻辑交给其他地方调用。
- **组织数据**　[列表](./05nbt/02list)保存一组值，[数据模板](./06template/01define)描述每个值有哪些字段。[奖励结算示例](../overview)展示了两者如何配合。
- **控制游戏行为**　[原生命令](./02base/05original-command)决定做什么，[入口](./02base/04top-statements)决定何时执行，[执行上下文](./minecraft/entities)决定由谁、在哪里执行。

## 按需查阅

| 关注的内容 | 相关文档 |
| --- | --- |
| 读写游戏数据 | [计分板与 NBT 地址](./02base/06references) · [读取命令结果](./minecraft/read-results) |
| 显示消息和动画 | [文本组件](../api/stdlib/text) · [展示实体与调度](./minecraft/displays) |
| 开发工具 | [命令行](./01project/cli) · [IDEA](./01project/03idea) · [排查问题](./01project/05troubleshooting) |
| 确认程序行为 | [源码测试](./01project/07source-tests) · [调试与预览](./01project/debugging) |
| 查找现有功能 | [标准库参考](../api/reference/) · [示例工程](../examples/) |
| 扩展工程 | [使用库](./08library/01import-and-use) · [Kotlin MNI](./09mni/01mni-framework) |

## 版本说明

示例使用 **MCFPP 0.2.0、JDK 25、Minecraft 26.3**。浏览器里的 [Playground](/zh/playground) 也以 26.3 为目标，内置编译器为 0.1.0。涉及新版入口和标准库的代码以本地 0.2.0 为准。其他游戏版本见[目标版本](./minecraft-versions)。

::: details 已有工程升级到 0.2.0 时可查阅的内容

- [`@Run` 与加载时机](./02base/04top-statements) · [进度回调、资源包与外部数据包](./01project/06vanilla-resources)
- [可空值](./advanced/nullable) · [`dat()`、`path<T>()` 与 `view<S>()`](./minecraft/projections)
- [向量与四元数](./minecraft/vectors) · [实体任务池](./minecraft/entity-pools)
- [测试场景](./01project/07source-tests) · [导出与提交库](./08library/02export-library)

:::
