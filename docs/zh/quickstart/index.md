---
prev: false
next:
  text: 创建工程
  link: /zh/quickstart/01project/01create-project
---

# MCFPP 开发指南

MCFPP 把有类型的函数、数据和原版命令编译成 Minecraft Java 版数据包。你可以把生成的目录直接放入世界。本站以 **MCFPP 0.2.0、JDK 25、Minecraft 26.3** 为例。

## 第一次使用

1. [创建工程](./01project/01create-project)，运行 `mcfpp build`，在游戏中看到 `Hello MCFPP!`。
2. [读懂一个完整函数](../overview)，用变量、循环和条件计算奖励。
3. [写第一个测试](./01project/07source-tests)，在独立世界检查得分，再用[断点或渲染预览](./01project/debugging)观察运行过程。

想快速看生成的命令，用 [`mcfpp repl`](./01project/cli)。在浏览器试写基础语法可打开 [Playground](/zh/playground)。它内置 MCFPP 0.1.0，目标为 Minecraft 26.3。练习 0.2.0 的入口、向量、实体池和完整工程时请使用本地 CLI。

## 0.2.0 中值得检查的代码

| 项目中有 | 检查方法 |
| --- | --- |
| 手动入口和进度回调 | [`@Run` 与加载时机](./02base/04top-statements) · [`entrypoints`](./01project/06vanilla-resources) |
| 可选数据 | [缺失来源、显式清除和回调](./advanced/nullable) |
| 实体或方块字段 | [`dat()` · `path<T>()` · `view<S>()`](./minecraft/projections) |
| 位移和旋转 | [向量与四元数，26.3](./minecraft/vectors) |
| 每个实体独立的任务 | [实体池，26.2 与 26.3](./minecraft/entity-pools) |
| 外部数据包或资源包 | [`[[packs]]` · `bundle` · overlay](./01project/06vanilla-resources) |
| 固定的测试场景 | [`@Test(scene)` · `fixture`](./01project/07source-tests) |
| 发布库与 Kotlin 提供者 | [`mcfpp submit --dry-run`](./08library/02export-library) |

## 按任务查语言功能

| 要做的事 | 阅读 |
| --- | --- |
| 保存和计算数值 | [变量与类型](./02base/01variables) · [运算符](./02base/expressions) · [数值转换](./advanced/conversions) |
| 组织执行过程 | [条件与循环](./02base/03logic-statements) · [文件顺序](./02base/04top-statements) · [命名空间与导入](./03namespace/01namespace) |
| 封装计算 | [函数](./04function/01define-and-call) · [传参](./04function/02static-params) · [默认值与扩展](./advanced/functions) · [内联](./04function/03inline-function) |
| 传入行为 | [Lambda](./04function/05lambda) · [`map` · `filter` · `fold`](./advanced/collections) |
| 存放一批数据 | [NBT](./05nbt/01nbt) · [`list`](./05nbt/02list) · [`dict`](./05nbt/03dict) · [`map`](./05nbt/04map) · [数组和范围](./advanced/containers) |
| 建模一组字段 | [模板与工厂](./06template/01define) · [嵌套](./06template/02template-nest) · [属性](./advanced/members) · [单例](./06template/06object) |
| 复用不同记录的字段 | [继承](./06template/07inheritance) · [结构类型](./advanced/structural-types) · [联合与守卫](./advanced/guards) |
| 定义固定选择 | [枚举](./advanced/enums) · [`const func`](./04function/04compiletime-function) |
| 让代码适用多种类型 | [泛型函数](./07generic/02generic_function) · [泛型模板](./07generic/03generic_class) · [只读参数](./07generic/01concrete_var) · [`in` · `out`](./advanced/variance) |

## 在游戏中使用

- [原生命令与插值](./02base/05original-command) · [标准库命令与资源 ID](./minecraft/commands) · [命令结果](./minecraft/read-results)
- [选择器与执行上下文](./minecraft/entities) · [实体模板](./minecraft/entity-templates) · [展示实体与调度](./minecraft/displays)
- [计分板与 NBT 地址](./02base/06references) · [队伍与游戏时间](../api/stdlib/game) · [数学函数](./minecraft/math)
- [字符串](./02base/strings) · [聊天文本与交互](../api/stdlib/text) · [标准库所有命名空间](../api/reference/)
- [完整示例工程](../examples/) · [目标版本与条件编译](./minecraft-versions)

## 工程与扩展

- [编辑器](./01project/03idea) · [`mcfpp.toml`](./01project/02config-file) · [依赖和锁文件](./08library/01import-and-use) · [构建与 IR](./01project/04build-and-ir) · [排错](./01project/05troubleshooting)
- [普通注释](./02base/02comments) · [从源码导出 API 文档](./11doc/01doc-comment)
- [Kotlin MNI 工程](./09mni/01mni-framework) · [参数与返回值](./09mni/02mni-framework-implementation) · [生成命令](./09mni/05access) · [Gradle 与测试](./10gradle/01gradle-configuration)
- [宏与回调](./mni-macros/overview) · [模板处理器](./mni-macros/declarations) · [Kotlin DSL](../api/kotlin-dsl) · [注解与 API](../api/)
