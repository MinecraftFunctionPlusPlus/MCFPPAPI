---
lastUpdated: true
---

# 创建第一个工程

## 在 IDEA 中创建（推荐）

![alt text](image-1.png)

1. 安装 [MCFPP 插件](https://github.com/Alumopper/mcfpp-language-support/releases)。
2. 选择 **File → New → Project → MCFPP**。
3. 输入名称和目录，选择可用的 JDK 25。
4. 等待工程同步，打开 `src/main/mcfpp/main.mcfpp`。
5. 点击右侧 **MCFPP → Build**。

>[!NOTE]
> 需要编写 Kotlin 扩展时，选择 **MCFPP MNI**。详细见 [MNI 入门](../09mni/01mni-framework)。

MCFPP插件内置匹配的 MCFPP CLI、标准库、语言服务和格式化工具。建议使用 JDK 25 及其以上版本运行编译器和 MNI 构建。需要 Node.js 20 或更新版本运行代码格式化服务。若要自定义 MCFPP CLI 等工具路径，可以在 **Settings → Tools → MCFPP** 中设置。

## 在 VSCode 中创建

![alt text](image-2.png)

1. 在插件市场中直接搜索安装 [MCFPP](https://marketplace.visualstudio.com/items?itemName=MangoFanFanw.mcfpp)。
2. 按下`Ctrl+Shift+P`打开命令面板，执行`MCFPP: New Project`。或者在左侧资源管理器的`MCFPP Projects`栏中点击右上角创建新项目按钮。
3. 等待工程同步，打开 `src/main/mcfpp/main.mcfpp`。
4. 点击`main`函数上方的`Run`按钮编译执行。或者在`MCFPP Projects`栏中选择`Tasks -> Build`编译。

## 使用 CLI 创建

根据提示下载并安装[MCFPP CLI](https://github.com/MinecraftFunctionPlusPlus/MCFPP/releases)。根据其中的说明安装MCFPP。

随后在终端执行如下命令。

```sh
mcfpp init hello
cd hello
mcfpp build
```

---

对于一个普通的 MCFPP 普通工程，其结构和主要文件如下：

```text
hello/
├── .mcfpp/
├── build/ （仅在构建后出现）
├── mcfpp.toml
├── mcfpp-packages.json
├── src/main/mcfpp/main.mcfpp
├── src/main/resources/data/
└── src/test/mcfpp/
```

`mcfpp.toml` 用于保存工程配置。`mcfpp-packages.json` 用于保存依赖声明。构建使用 `.mcfpp/` 保存缓存，并将产物写入 `build/`。

## 编写第一个函数

在`src/main/mcfpp/main.mcfpp`中写下第一个函数：

```mcfpp
func main() {
    print("Hello MCFPP!")
}
```

>[!TIP]
> 在本站代码块中，将鼠标移到 `print`之类的标准库函数上，即可查看对应函数 API 文档信息。

在先前执行的创建工程的命令 `mcfpp init hello` 会将工程默认命名空间设为 `hello`。构建后，数据包目录为 `build/hello/`。接下来，将构建得到的数据包部署到 Minecraft 存档中：

1. 将 `build/hello/` 复制到存档的 `datapacks/` 目录。
2. 在游戏中执行 `/reload`。
3. 执行 `/function hello:main`。

若成功，聊天栏将显示 `Hello MCFPP!`。

IDEA 和 VSCode 插件中亦内置 [DatapackSandBox](https://dbs.afox.moe) 作为数据包的模拟运行环境和简单渲染环境，可在不用打开游戏的情况下快速查看数据包运行结果。MCFPP 插件的断点调试功能也是依赖这个沙盒环境的。

构建或工具配置问题见[处理构建问题](./05troubleshooting)。
