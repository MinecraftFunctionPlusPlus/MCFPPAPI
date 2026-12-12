# 创建与运行数据包

一个 MCFPP 工程包含源码、配置和构建产物。以名为 `hello` 的工程为例，通常会用到三个位置。

| 路径 | 用途 |
| --- | --- |
| `src/main/mcfpp/main.mcfpp` | 新工程的第一个源文件 |
| `mcfpp.toml` | 工程名称和 Minecraft 目标版本等设置 |
| `build/hello/` | 构建后可安装到世界中的数据包 |

## 安装与构建

MCFPP 0.2.0 使用 JDK 25。命令行和编辑器都可以创建工程，任选一种方式即可。

### 命令行

[下载 MCFPP 0.2.0](https://github.com/MinecraftFunctionPlusPlus/MCFPP/releases/tag/v0.2.0)。Windows 使用 `mcfpp-0.2.0.zip`，Linux 和 macOS 使用 `mcfpp-0.2.0.tar.xz`。完整解压后，`bin` 和 `lib` 应位于同一目录。

将 `JAVA_HOME` 设为 JDK 目录，把 JDK 与 MCFPP 各自的 `bin` 加入 `PATH`。重新打开终端后，可以用以下命令检查安装。

```sh
java -version
mcfpp --version
```

当终端显示 Java 25 和 `MCFPP 0.2.0 (toolchain java25-v1)` 时，下面三行命令会创建工程目录、进入目录并构建数据包。

```sh
mcfpp init hello
cd hello
mcfpp build
```

`mcfpp init` 只在创建工程时使用。以后修改源码，在工程目录中运行 `mcfpp build` 即可。

::: details 只有单独的 JAR 时如何调用

只有 JAR 时，用 `java --sun-misc-unsafe-memory-access=allow -jar /path/to/MCFPP-0.2.0.jar` 替换命令开头的 `mcfpp`，其中路径指向下载的文件。

:::

::: details 在 IntelliJ IDEA 中创建工程

安装 [MCFPP 插件](https://github.com/Alumopper/mcfpp-language-support/releases/tag/v0.7.0)，在 **File → New → Project** 中选择 **MCFPP**，填写名称 `hello` 和工程位置，选择 JDK 25。同步后通过 **MCFPP → Build** 构建。`MCFPP MNI` 选项用于[编写 Kotlin 扩展](../09mni/01mni-framework)。

![IDEA 工程向导](image-1.png)

:::

::: details 在 VS Code 中创建工程

安装 [MCFPP 扩展](https://marketplace.visualstudio.com/items?itemName=MangoFanFanw.mcfpp)，在命令面板执行 **MCFPP: New Project**。同步后在 **MCFPP Projects → Tasks** 中选择 **Build**。已有工程可以直接打开 `mcfpp.toml` 所在的文件夹。

![VS Code 创建工程](image-2.png)

:::

## 源码中的入口

新工程的 `main.mcfpp` 里有这样一段定义。

```mcfpp
@Run
func main() {
    print("Hello MCFPP!")
}
```

`func main()` 定义了一个名为 `main` 的函数。空括号表示调用它时无需传入数据。函数体中的 `print` 将双引号里的文字发送到聊天栏。

`@Run` 让游戏可以通过 `/function` 调用这个入口。文件名和函数名都叫 `main` 是新工程的惯例。想在数据包加载时自动执行的代码可以使用 [`@Load`](../02base/04top-statements)。

## 在世界中运行

默认目标是 Minecraft Java 26.3。其他游戏版本需要先[配置目标版本](../minecraft-versions)并重新构建。

将 `build/hello/` 整个目录复制到存档的 `datapacks/` 下。安装后的文件路径应为 `datapacks/hello/pack.mcmeta`。

```text
/reload
/function hello:main
```

第一条游戏命令让世界重新加载数据包。第二条调用 `hello` 命名空间中的 `main`，聊天栏会显示 `Hello MCFPP!`。`hello` 是新工程的默认[命名空间](../03namespace/01namespace)。

**修改后仍看到旧消息**，通常是因为世界加载的是之前复制的文件。重新构建后要更新存档中的副本，再执行 `/reload`。找不到函数时见[常见问题](./05troubleshooting)。

::: details 工程里的其他目录

| 路径 | 用途 |
| --- | --- |
| `mcfpp-packages.json` | MCFPP 库和 JVM 依赖 |
| `src/main/resources/data/` · `src/main/resources/assets/` | 原版数据和客户端资源 |
| `src/test/mcfpp/` | 在沙盒中运行的测试 |
| `.mcfpp/` | 工具缓存 |

:::

[编辑器](./03idea)可以借助 Datapack Sandbox 运行函数。[命令行与 REPL](./cli)介绍如何查看生成的命令。
