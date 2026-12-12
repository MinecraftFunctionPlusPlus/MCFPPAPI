# 命令行与 REPL

在工程目录或其子目录中运行 `mcfpp`，CLI 会向上查找 `mcfpp.toml`。也可用 `mcfpp --project ./hello build` 指定目录或配置文件。用 `mcfpp --help` 列出子命令，用 `mcfpp build --help` 查看某个命令的选项。

## 交互查看命令

运行 `mcfpp repl`，在提示符后逐行输入。终端显示生成的 Minecraft 命令。要观察实际游戏状态，用[源码测试](./07source-tests)或在世界里执行数据包。

```text
mcfpp> var n = 2
mcfpp> print(n + 1)
mcfpp> :show
mcfpp> :show repl:main.mcfpp__top__
mcfpp> :undo
mcfpp> print(n * 5)
mcfpp> :quit
```

第一次 `print` 的输出包含 `tellraw @a "3"`。`:undo` 撤销上一次成功提交的代码，变量 `n` 仍然可用，第二次得到 `10`。追加代码时只显示新增命令，改写已有函数时显示受影响函数的完整内容。编译失败后可以继续使用之前的定义。

| 操作 | 效果 |
| --- | --- |
| `Tab` · `Ctrl+R` · `↑` | 补全名称和成员、搜索历史、取上一条输入 |
| `...>` · `Ctrl+C` | 继续多行输入、取消当前片段 |
| `:show` · `:show ID` | 列出函数、查看完整命令 |
| `:reset` · `:help` · `:quit` | 清空会话代码、查看帮助、退出 |

```sh
mcfpp repl --mc-version 1.21.8 -O0
mcfpp repl --project . --locked --offline
echo "print(6 * 7)" | mcfpp repl
```

第一行选择独立会话的版本与优化等级。第二行显式加载当前工程的目标、源码、依赖和本地 MNI，需要有效锁及完整缓存。修改工程文件后重开会话。第三行只输入一段 UTF-8 源码，标准输出接收编译结果，标准错误接收诊断。会话退出时清理临时产物，历史保存在 `~/.mcfpp/repl.history`。

## 按任务选择命令

| 命令 | 用途和结果 |
| --- | --- |
| `init hello` · `init hello --mni` | [创建工程](./01create-project)，后者附 Kotlin 宏、绑定和测试 |
| `add` · `remove` | 增删[包依赖](../08library/01import-and-use)，加 `--mni` 管理 JVM 依赖 |
| `install` · `update` | 按锁准备依赖、在声明范围内重新选版本 |
| `build` · `clean` | [生成数据包和库](./04build-and-ir)、移除 `targetPath` 下的产物 |
| `test --list` · `test` | 发现测试、执行并生成报告 |
| `debug --stdio` | 启动[调试适配器](./debugging)，供 DAP 客户端连接 |
| `ide-model --json` | 准备依赖并导出源目录、工具链和依赖模型，供编辑器同步 |
| `doc` | 从 [`///` 注释](../11doc/01doc-comment)生成离线 HTML 和 JSON |
| `submit --dry-run` | 在本地[检查送审包](../08library/02export-library)，输出到 `.mcfpp/submission/` |

## 调整编译行为

```sh
mcfpp build -O0 --dump-ir=baseline
mcfpp build -O2 --dump-ir=optimized
mcfpp build --checked-math --checked-nbt-path
```

`-O0`、`-O1`、`-O2` 选择优化等级，默认 2。比较 `build/baseline` 与 `build/optimized` 中的 [IR](./04build-and-ir)。定位某一优化时，可用 `--disable-pass=<id>` 关闭可选步骤。`-maxWhileInline` 控制循环展开上限，默认 32。

- `--checked-math` 开启部分动态算术检查，如旧目标的整数除零、26.3 的开方与浮点幂定义域。`--checked-nbt-path` 检查动态路径片段和分隔符。两者默认关闭。
- `--reuse-build` 在输入和产物一致时复用编译结果。`--no-reuse-build` 强制重编。`--locked` 要求锁文件有效且禁止改写，`--offline` 禁止下载。
- `-dumpMacroExpansion` 查看宏展开，`-macroMaxDepth` 和 `-macroMaxNodes` 默认分别为 64、100000。`-level=DEBUG` 显示详细日志，`-printAll` 打印编译结果。
- `--run-info` 在普通产物旁写出 `mcfpp.run.json`。`--debug-info` 和 `--render-info` 分别生成[调试与预览](./debugging)产物。`--stack-leak-check` 每 tick 检查残留调用帧。
