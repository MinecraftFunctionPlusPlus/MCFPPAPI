# 导出库与提交审核

::: tip 可以稍后阅读
把数据包放进存档只需要[构建产物](../01project/04build-and-ir)。需要让别的工程导入你的函数和类型时，再了解库的版本、坐标和审核流程。
:::

把一个可复用的奖励函数交给其他工程。`mcfpp build` 导出函数、类型和资源，`mcfpp submit --dry-run` 准备本地送审包。示例坐标需要换成自己的组名和包名。

## 定义库和版本

运行 `mcfpp init scores`，进入 `scores`，把 `mcfpp.toml` 写成以下内容。

```toml
schema = 1
name = "scores"
namespace = "example.utils"
version = "26.3"
sourcePath = "src/main/mcfpp"
targetPath = "build"
dataPath = "src/main/resources/data"
noDatapack = true

[toolchain]
version = "java25-v1"

[library]
coordinate = "io.github.example:score-utils"
version = "1.0.0"

[publish]
license = "MIT"
```

顶层 `version` 选择 Minecraft 目标，`library.version` 是库的发行版本，`toolchain.version` 选择工具链。`license` 填实际许可。默认同时输出数据包和库。只发布库时，`noDatapack = true` 关闭数据包和对应的入口检查。只要数据包时用 `noMcLib = true`。

用以下内容替换 `src/main/mcfpp/main.mcfpp`。

```mcfpp
namespace example.utils

/// Add five reward points.
/// @param score Base points.
/// @return Points including the bonus.
func addBonus(score: int): int {
    return score + 5
}
```

运行 `mcfpp build` 后查看 `build/bin.mclib`、`build/module.json` 和模块资源。用 `mcfpp doc` 预览公开声明。若消费方报告库格式不兼容，先核对双方 CLI 版本，再用匹配的编译器从源码重新导出。

## 检查送审包

把工程提交到公开的 GitHub 源码仓库，保持工作树干净，确保远端能找到当前 HEAD。默认从 Git 的 `origin` 获取仓库，也可以在 `[publish]` 设置 `source-repo = "owner/repo"`。

```sh
mcfpp submit --dry-run
```

检查 `.mcfpp/submission/` 中的描述文件、库 ZIP、坐标、版本和依赖。缓存齐全时可加 `--offline`。导出本地 MNI 绑定还会生成 `-mni.jar`。打开 `[mni] enabled = true`，把 Kotlin 提供者放在 `src/main/kotlin` 并显式声明绑定。作者工程的额外 Gradle 运行依赖只在本工程可用，检查打包的提供者是否可以独立加载。

## 发布源码并送审

用 `gh` 登录后，按需要选择以下一种方式。两种方式都会创建或复用对应源码 Release 并核对提交与文件摘要。

- `mcfpp submit` 打开或打印预填的 Mcfpm Issue 表单。核对内容后在网页提交。
- `mcfpp submit --create-issue` 直接创建审核 Issue，需要当前账号能在目标仓库创建 Issue。

默认标签为 `v1.0.0`。在 `[publish.github]` 可指定 `release-tag` 和 `issue-repo`。相同文件可以重试，文件内容变化时提升库版本。维护者批准后，仓库流程核对发布文件并发布制品。

## 在另一个工程使用

发布后执行 `mcfpp add 'io.github.example:score-utils@^1.0.0'`。包坐标用于[安装依赖](./01import-and-use)，源码使用库声明的命名空间。构建并运行后输出 `15`。

```mcfpp
import example.utils:addBonus

@Run
func main() {
    print(addBonus(10))
}
```
