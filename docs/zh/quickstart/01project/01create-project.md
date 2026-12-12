# 第一个数据包

这个练习会生成一个叫 `hello` 的数据包。执行 `/function hello:main`，聊天栏会显示一条消息。先用命令行或编辑器创建一次工程，再看入口代码。

## 安装并创建工程

安装 JDK 25，下载 [MCFPP 0.2.0](https://github.com/MinecraftFunctionPlusPlus/MCFPP/releases/tag/v0.2.0)。Windows 选 `mcfpp-0.2.0.zip`，Linux 和 macOS 选 `mcfpp-0.2.0.tar.xz`。完整解压，保持 `bin` 和 `lib` 并列。将 `JAVA_HOME` 指向 JDK 目录，将 JDK 和发行包各自的 `bin` 加入 `PATH`，重新打开终端。

```sh
java -version
mcfpp --version
mcfpp init hello
cd hello
mcfpp build
```

第二条命令应显示 `MCFPP 0.2.0 (toolchain java25-v1)`。只有单独的 JAR 时，用 `java --sun-misc-unsafe-memory-access=allow -jar /path/to/MCFPP-0.2.0.jar` 替换命令中的 `mcfpp`。新工程默认面向 Minecraft Java 26.3。其他版本请先修改 [`mcfpp.toml` 的目标版本](../minecraft-versions)。

## 从编辑器创建

**IntelliJ IDEA**　安装 [MCFPP 插件](https://github.com/Alumopper/mcfpp-language-support/releases/tag/v0.7.0)，选择 **File → New → Project → MCFPP**，填写 `hello` 和目录，选择 JDK 25。同步后选择 **MCFPP → Build**。编写 Kotlin 扩展时选 [MCFPP MNI](../09mni/01mni-framework)。

![IDEA 工程向导](image-1.png)

**VS Code**　安装 [MCFPP 扩展](https://marketplace.visualstudio.com/items?itemName=MangoFanFanw.mcfpp)，在命令面板执行 **MCFPP: New Project**。同步后在 **MCFPP Projects → Tasks** 中选择 **Build**。已有工程直接打开 `mcfpp.toml` 所在文件夹。

![VS Code 创建工程](image-2.png)

## 读懂生成的入口

打开 `src/main/mcfpp/main.mcfpp`。

```mcfpp
@Run
func main() {
    print("Hello MCFPP!")
}
```

`@Run` 标记可手动调用的入口。`func` 定义函数，空括号表示无需参数。`print` 把消息发到聊天栏。把鼠标放到函数名上可以查看本站的 API 说明。要随数据包加载执行，使用 [`@Load`](../02base/04top-statements)。

| 路径 | 在这里做什么 |
| --- | --- |
| `mcfpp.toml` | 指定目标版本、默认命名空间和目录 |
| `mcfpp-packages.json` | 声明库和 JVM 依赖 |
| `src/main/mcfpp/` | 正式源码 |
| `src/main/resources/data/` · `assets/` | 原版数据和客户端资源 |
| `src/test/mcfpp/` | 由沙盒执行的测试 |
| `.mcfpp/` · `build/` | 工具缓存和构建产物 |

## 在世界中运行

1. 把含 `pack.mcmeta` 的 `build/hello/` 整个复制到存档的 `datapacks/` 下。应能找到 `datapacks/hello/pack.mcmeta`。
2. 在游戏里执行 `/reload`，再执行 `/function hello:main`。`hello` 来自默认命名空间，`main` 来自函数名。
3. 看到 `Hello MCFPP!` 后，将函数体换成 `print(6 * 7)`。重新构建、更新存档中的包并重复上一步，应看到 `42`。

也可以在 [编辑器](./03idea) 中用 Datapack Sandbox 运行，或用 [REPL](./cli) 查看生成的命令。找不到入口时对照[构建产物](./04build-and-ir)和[常见问题](./05troubleshooting)。
