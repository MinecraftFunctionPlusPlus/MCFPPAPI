# MCFPP 示例

每个编号对应一个独立工程。各页会解释核心代码和运行结果，文末附有完整源码和测试。编号与仓库目录对应，可以直接查阅感兴趣的主题。

初次接触 MCFPP 时，[范围求和](./01-language-basics)展示了变量怎样随循环改变。[奖励结算](./03-functions-collections)用一组分数说明筛选和求和。如果关心游戏里的效果，[聊天组件](./04-text-commands)和[弹跳动画](./07-display-animation)都给出了可见的结果。

::: details 在本地运行示例工程

文档中的代码使用 MCFPP 0.2.0、Minecraft Java 26.3 和 JDK 25。仓库链接指向示例的原始版本。在 0.2.0 中，手动入口和 `handleUse` 需要 `@Run`，实体模板用 `summon({})` 传入空的额外 NBT。

```sh
git clone https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example.git
cd MCFPP_Example/01-language-basics
mcfpp build
mcfpp test --dsb-jar /path/to/datapack-sandbox-cli.jar
```

将 JAR 路径替换为本机的 DatapackSandbox CLI。源码测试会在 DSB 世界中执行。要在游戏里运行，把 `build/basics` 放入存档的 `datapacks`，执行 `/reload` 和 `/function showcase.basics:main`。聊天栏应依次出现 `sum=15`、`factorial=120`、`2.5`。

IDEA 可以打开含 `mcfpp.toml` 的编号目录。VS Code 可以直接打开仓库的 `examples.code-workspace`。[示例 09](./09-tests-debugger)说明了断点处能看到哪些变量。

:::

[示例仓库](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/tree/8f39d3921157404c642f1613fa40811f35213761) · [构建兼容的 DSB 运行时](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/tools/runtime/README.md)

## 语言与数据

- [01 · 范围、递归与浮点数](./01-language-basics)
- [02 · 给坐标加上名字](./02-data-models)
- [03 · 用集合回调结算奖励](./03-functions-collections)
- [04 · 从聊天组件到计分板命令](./04-text-commands)
- [05 · 复制 NBT 地址](./05-score-nbt)

## 实体与游戏资源

- [用向量计算两点的距离，用四元数插值](../quickstart/minecraft/vectors)
- [让每个实体运行自己的倒计时](../quickstart/minecraft/entity-pools)
- [读写带点号的 NBT 键并备份记录](../quickstart/minecraft/projections)

- [06 · 分别修改两个展示实体](./06-entities-context)
- [07 · 逐 tick 播放弹跳动画](./07-display-animation)
- [08 · 让进度奖励调用 MCFPP](./08-vanilla-resources)

## 测试、扩展与编辑器

- [09 · 在递归调用中观察局部变量](./09-tests-debugger)
- [10 · 用 Kotlin 展开带回调的宏](./10-kotlin-mni)
- [11 · 沿着符号跨文件导航](./11-editor-tour)
