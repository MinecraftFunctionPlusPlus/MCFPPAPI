---
lastUpdated: true
---

# IDEA 插件

## 打开并同步工程

使用 **File → Open** 打开包含 `mcfpp.toml` 的目录。插件会自动解析工程，读取 CLI 导出的工程信息，配置源码、资源、JDK 和依赖。右侧 **MCFPP** 工具窗口显示同步状态。

MNI 工程同步后，Kotlin 源码可以导航到编译器 API 和 Maven 依赖。修改配置或依赖后保存，插件会重新同步。也可点击 **Synchronize** 手动同步。

## 编写与整理代码

插件提供补全、参数提示、文档、声明导航、查找引用和重命名，以及原生 MNI 声明指定 Kotlin/JVM 方法，例如：

```mcfpp
func add(left: int, right: int): int = example.mni.Arithmetic.add

@Run
func main() {
    print(add(20, 22))
}
```

使用 **Code → Reformat Code** 手动格式化。默认缩进为四个空格，行宽为 100 列。项目中的 Prettier、Linter 配置和忽略文件可以调整行为。

## 运行任务

| 任务 | 用途 |
| --- | --- |
| **Build** | 准备依赖并编译数据包 |
| **Install** | 准备依赖 |
| **Update** | 按声明的版本范围更新依赖 |
| **Clean** | 删除构建输出 |
| **Lint** | 检查代码 |
| **Format Check** | 检查格式 |
| **Dump IR** | 构建并导出可读的编译记录 |
| **Test** | 运行 MCFPP 源码测试；启用 MNI 时也运行 JVM 测试 |

首次打开工程会创建这些运行配置。默认配置是 **MCFPP Build**。配置可设置工作目录、环境变量、附加参数、`offline` 和 `locked` 选项。

点击顶部运行按钮或工具窗口中的任务按钮构建完成后，点击 **Open Build Output** 可快速打开数据包目录。

## 调试运行单个函数

点击 `main` 函数声明左侧的运行图标，选 **Debug**，即可使用断点、调用栈和变量监视功能调试代码。[示例 09](../../examples/09-tests-debugger) 提供可观察的递归调用。

选择 **Run (Render)** 会使用 DatapackSandbox 进行简单的渲染预览。点击渲染窗口中的 **Play** 开始推进 tick。[示例 07](../../examples/07-display-animation)提供了一个展示实体弹跳的动画演示。

>[!TIP]
> 为了更好的渲染观察效果，可以在MCFPP设置中选择导入一个 Minecraft 的客户端jar文件。MCFPP 插件将会解析文件中 Minecraft 资源包，并将其作为沙盒的渲染用资源包。若不安装资源包，沙盒将会使用内置的默认简单材质模型。

## 配置工具

打开 **Settings → Tools → MCFPP**，设置：

- **JDK 25**：运行 CLI 和 Kotlin MNI 构建。
- **Node.js**：运行 Prettier 与 Linter。
- **命令服务 Java**：运行 Minecraft 命令服务，使用 Java 25。
- **外部工具路径**：需要时选择外部 CLI 或格式化包。

>[!NOTE]
> 语言服务需要带 LSP 支持的 IDEA 发行版。
