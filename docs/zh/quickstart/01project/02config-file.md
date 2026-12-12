---
lastUpdated: true
---

# 工程配置

::: tip 默认配置何时够用
新建工程的默认设置已经可以构建数据包。需要更换 Minecraft 版本时，只看下方的 `version` 即可。等源码和资源需要分目录管理时，再查路径设置。
:::

MCFPP 在工程根目录中使用 `mcfpp.toml` 作为配置文件。CLI 从当前目录向上查找这个文件，也可以通过 `--project` 指定工程配置文件路径。

## 一个完整的普通工程配置示例

```toml
schema = 1
name = "hello"
namespace = "hello"
version = "26.3"
description = "My first MCFPP datapack"
sourcePath = "src/main/mcfpp"
dataPath = "src/main/resources/data"
assetsPath = "src/main/resources/assets"
targetPath = "build"

[toolchain]
version = "java25-v1"

[mni]
enabled = false
```

| 字段                | 用途                                                 |
|---------------------|------------------------------------------------------|
| `schema`            | 配置格式版本，当前为 `1`                             |
| `name`              | 工程名称，也是输出数据包目录名                       |
| `namespace`         | 默认命名空间                                         |
| `version`           | 本次构建的 Minecraft 目标版本，默认为 `26.3`                        |
| `description`       | 数据包描述                                           |
| `sourcePath`        | MCFPP 源码目录，递归读取 `.mcfpp` 文件               |
| `dataPath`          | 附加数据资源目录，其内容复制到数据包的 `data/` 下    |
| `assetsPath`        | 客户端资源目录，非空时生成 `<name>-resources` 资源包 |
| `entrypoints`       | 公开原版函数 ID 到 MCFPP 顶层函数的映射              |
| `resourceOverrides` | 允许替换编译产物的数据资源相对路径列表               |
| `targetPath`        | 构建输出根目录，位于工程目录内                       |
| `toolchain.version` | CLI 使用的工具链标识                                 |
| `mni.enabled`       | 是否准备 Kotlin MNI 源码和依赖                       |

相对路径从工程根目录计算。`targetPath` 使用独立的子目录，例如 `build` 或 `out`。`mcfpp clean` 会删除这个输出目录。

## 编译选项

在顶层 `args` 中配置编译选项。将这一行放在第一个 `[表名]` 之前：

```toml
args = ["-level=INFO", "--dump-ir"]
```

命令行选项优先于文件中的同名选项：

```sh
mcfpp build -level=WARN
mcfpp build --dump-ir=inspect
mcfpp --project ./hello build
```

>[!NOTE]
> `--dump-ir=inspect` 将会把 IR 写入 `build/inspect/`。参见[构建产物与 IR](./04build-and-ir)。

## 选择产物与运行时检查

默认同时生成数据包和库。下面的配置只需要数据包，并启用两种检查。把前两行放在 `mcfpp.toml` 的第一个表之前，在文件末尾添加 `[behavior]`。已有同名表时直接把字段放进去。

```toml
noDatapack = false
noMcLib = true

[behavior]
checkedNbtPath = true
checkedMath = true
```

只[导出库](../08library/02export-library)时，设置 `noDatapack = true`、`noMcLib = false`。构建数据包时才检查入口。

| 默认关闭的选项 | 何时开启 | 临时覆盖 |
| --- | --- | --- |
| `checkedNbtPath` | 将动态字符串接在已有地址后，片段可能以 `[` 或 `{` 开头。运行时选择分隔符，空片段视为无效地址。已知索引也可直接用[类型化访问](../minecraft/projections) | `--checked-nbt-path` |
| `checkedMath` | 需要检查旧版本的动态整数除零，或 26.3 的开方、浮点幂等运算的定义域 | `--checked-math` |

用 `mcfpp build --no-checked-math` 只关闭这次构建的算术检查。编译期已知的 NBT 路径仍会校验。

## 依赖和 MNI

在 `mcfpp-packages.json` 中声明 MCFPP 库和 JVM 依赖。CLI 更新 `mcfpp.lock` 和 MNI 工程的 `mcfpp-mni.lock`。将配置、依赖声明和锁文件提交到版本库。

MNI 工程可使用 `[mni]` 配置 JVM 仓库、插件和 Gradle 扩展。详细见 [Gradle 与 Kotlin 构建](../10gradle/01gradle-configuration)。

## 原版内容和资源包

将 mcfunction、进度、配方等原生数据包内容放在 `dataPath/<namespace>/`，模型和贴图等资源包资产放在 `assetsPath/<namespace>/`。详见[原版资源协同](./06vanilla-resources)。
