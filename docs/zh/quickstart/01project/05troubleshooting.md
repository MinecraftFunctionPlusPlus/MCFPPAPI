# 按现象排查问题

## 终端和编辑器给出的结果不同

在 `hello` 工程的上一级目录运行下面的命令。`--project` 可以排除终端当前目录选错工程的情况。

```sh
java -version
mcfpp --version
mcfpp --project ./hello build
```

本指南使用 JDK 25、`MCFPP 0.2.0 (toolchain java25-v1)`。检查 `PATH`、`MCFPP_JAVA_HOME`、IDEA 的 **Settings → Tools → MCFPP** 中选择的外部 CLI，以及 `mcfpp.toml` 里的游戏版本。打开控制台第一条源码错误对应的行，修复后重新构建。

## 构建成功却找不到函数

1. 用[第一个数据包](./01create-project)的 `@Run func main()` 检查入口。只写普通函数名 `main` 无法保证它被保留。确认 `noDatapack` 已关闭。
2. 用 `mcfpp build --dump-ir` 生成[链接记录](./04build-and-ir)，在 `build/ir/03-linked.ir` 和 `build/hello/data/hello/function/` 查找入口。目录 `build/hello` 中的 `hello` 取自 `name`，函数 ID 的前缀取自命名空间。
3. 确认存档中存在 `datapacks/hello/pack.mcmeta`。更新世界里的副本，执行 `/reload`、`/datapack list enabled`、`/function hello:main`。
4. 进度奖励和外部包需要固定名称时，核对 [`entrypoints` 映射](./06vanilla-resources)的左右两侧，并用公开 ID 调用。

## 输出为空、为零或使用了旧值 {#run-info}

先在同一个玩家上下文中调用入口。检查记分项和目标是否存在，特别是 `@s` 在计划任务中是否还指向该玩家。用 [`tryRead`](../minecraft/projections) 分开处理读到 `0` 和读取失败。

使用 0.2.0 和目标 26.3 在 Datapack Sandbox 运行多组示例时，带 `--run-info` 的构建曾出现空输出、意外的零值和四元数插值除零。比较时先运行 `mcfpp build`，重新加载新包。本站的条件绑定、可空值和向量示例在普通构建与 `mcfpp build -O0` 中均得到文中结果。

## 资源冲突或没有更新

遇到重复路径或缺失引用时，先看错误列出的两个来源，确认 `data/<namespace>/function` 的目录名、命名空间和 JSON 引用。构建失败时旧包仍可能存在。需要替换某个数据文件时，按[资源覆盖规则](./06vanilla-resources)列出精确路径。

## 依赖、离线构建和 MNI

- 修改 `mcfpp-packages.json` 后运行 `mcfpp install`。需要在允许范围内升级时运行 `mcfpp update`。在可联网的环境准备好依赖后，用 `mcfpp --locked --offline build` 检查锁文件与缓存。MNI 还需要本地 Gradle 发行包和 JVM 依赖。
- 遇到 `KotlinReflectionNotSupportedError`，查看 IDE 实际选中的 CLI，确认完整发行包与插件匹配。要查看实现，先同步 MNI 工程，再从 **External Libraries** 打开随附源码或附加发行包的 `*-sources.jar`。
- 原生函数绑定失败时，核对 [`@MNIFunction`](/zh/api/annotation/mnifunction) 的类型列表、静态方法、`NativeCallContext` 和 MCFPP 显式声明。
