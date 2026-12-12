---
lastUpdated: true
---

# 构建产物与 IR

::: tip 初读只需看第一节
只想安装数据包时，读到“查看数据包”一节就够了。IR 是编译器对程序的中间表示。需要追查某个函数为什么消失，或一条命令从哪里来时，再看后面的记录。
:::

## 查看数据包

运行 `mcfpp build` 后，输出位于 `targetPath` 指定的目录。以下配置使用 `name = "hello"` 和 `targetPath = "build"`：

```text
build/
├── hello/
│   ├── pack.mcmeta
│   └── data/
│       ├── hello/function/
│       └── minecraft/tags/function/
├── bin.mclib
└── module.json
```

`hello/` 是游戏加载的数据包。`bin.mclib` 和 `module.json` 用于库导出，位于数据包目录之外。Minecraft 目标版本决定包格式和命令生成方式。

`assetsPath` 中有文件时，同时生成 `hello-resources/` 资源包。

在 `03-linked.ir` 中查看 `dataPath` 中的资源来自哪个包、有哪些引用和保留理由。开发版还支持[优化手写函数与采集运行记录](./optimization)。

## 导出可读的编译记录

IR 是编译器处理中间结果的文本表示。它帮助你比较源码、生成命令和最终输出。

在 IDEA 右侧选择 **MCFPP → Dump IR**，或运行：

```sh
mcfpp build --dump-ir
```

查看这三份 IR 文件。

| 文件 | 内容 |
| --- | --- |
| `build/ir/01-compiled.ir` | 已编译函数的类型化基本块、指令、源码位置和已生成命令 |
| `build/ir/02-optimized.ir` | 编译器整理入口与运行时初始化后的结果 |
| `build/ir/03-linked.ir` | 最终保留、省略的资源及引用来源 |

基本块是一段顺序执行的指令。部分函数直接生成 Minecraft 命令，这类函数会明确标为直接生成，记录中保留实际命令。

控制台中的 IR 路径可以点击。也可以指定另一个输出目录：

```sh
mcfpp build --dump-ir=inspection
```

相对目录从构建输出根目录计算，上例输出到 `build/inspection/`。

## 用一个小例子跟踪输出

```mcfpp
func add(a: int, b: int): int {
    return a + b
}

@Run
func main() {
    external count: int = 2
    print(add(count, 3))
}
```

1. 运行 **Dump IR**。
2. 在 `01-compiled.ir` 中查找 `add` 和 `main`。
3. 比较 `02-optimized.ir` 中的入口及初始化命令。
4. 在 `03-linked.ir` 中查看标准库资源的保留理由。
5. 打开数据包中的 `main.mcfunction`，检查最后生成的命令。

生成的内部函数名称由编译器决定。按源码位置和调用关系查找，可以更稳定地跟踪结果。

## 调试、渲染与重复构建

| 命令 | 在默认输出目录下生成的内容 |
| --- | --- |
| `mcfpp build --debug-info` | `build/debug/` 中的调试数据包和 `mcfpp.debug.json`，保留源码单步所需的位置 |
| `mcfpp build --render-info` | `build/preview/` 中的优化数据包和 `mcfpp.render.json`，供渲染器定位入口 |

重复构建时可显式加 `--reuse-build`，复用输入和产物都未改变的本地编译结果。`mcfpp test --reuse-build` 同样可以复用测试编译结果，每条测试仍在新世界执行。详见[源码测试](./07source-tests)。
