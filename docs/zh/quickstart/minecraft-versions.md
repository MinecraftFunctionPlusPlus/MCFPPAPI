---
lastUpdated: true
---

# Minecraft 目标版本

`mcfpp.toml` 中的 `version` 选择本次构建的 Minecraft Java 版目标。每次构建生成一个目标版本的数据包。

本地 CLI 和 IDEA 的新工程默认目标为 `26.3`。已有工程按自己的 `version` 构建。本站 [Playground](/zh/playground) 内置 MCFPP 0.1.0，游戏目标固定为 `26.3`。运行[示例工程](/zh/examples/)时，请使用本地 0.2.0 工具链。

```toml
version = "26.3"
```

切换版本后重新构建。需要保留多个版本的产物时，分别设置 `targetPath`，例如 `build-1.21.8` 和 `build-26.3`。

## 受支持的目标

当前目标表包含以下版本：

| 系列 | 版本 |
| --- | --- |
| 26.x | `26.1`、`26.2`、`26.3` |
| 1.21 | `1.21`、`1.21.1`、`1.21.2`、`1.21.3`、`1.21.4`、`1.21.5`、`1.21.6`、`1.21.7`、`1.21.8` |
| 1.20 | `1.20.4`、`1.20.5`、`1.20.6` |

编译目标版本将决定包格式支持和可用的命令能力。

## 根据版本选择源码

```mcfpp
@Run
func main() {
#if MC >= 26.3
    print("Number provider target")
#elif MC >= 26.1
    print("26.x target")
#else
    print("Legacy target")
#endif
}
```

每条版本选择指令以`#`开头，必须独占一行。支持的版本运算符包括 `==`、`!=`、`<`、`<=`、`>` 和 `>=`。

>[!NOTE]
>### 浮点运算
>
>`26.3` 使用 Minecraft 数值提供器和 NBT float。较早目标使用计分板模拟的浮点运算。编译器按 `version` 选择对应标准库和运行时资源。
>
>相同的源码可以保留 `float` 类型。更换目标后，使用 [Dump IR](./01project/04build-and-ir) 检查实际生成的命令。
