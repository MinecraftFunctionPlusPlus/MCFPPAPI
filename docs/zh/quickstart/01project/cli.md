# 命令行与 REPL

::: tip 初次构建
日常修改源码后，在工程目录中执行 `mcfpp build` 就够了。安装和首次运行见[创建与运行数据包](./01create-project)。想知道某个表达式会生成哪些命令时，再用本页的 REPL。
:::

`mcfpp` 会从当前目录向上查找工程配置 `mcfpp.toml`。例如，终端位于 `hello/src` 时，`mcfpp build` 也能找到 `hello` 工程。在工程外可以用 `mcfpp --project ./hello build` 指定目录，`--project` 也接受配置文件路径。

`mcfpp --help` 列出所有子命令。将 `--help` 放在子命令后面，如 `mcfpp build --help`，就能看到这个命令的选项。

## 交互查看命令

REPL 是一个交互式编译环境。`mcfpp repl` 启动一次会话，前面定义的变量在后续输入中仍然可用。下面的 `mcfpp>` 是终端提示符。

```text
mcfpp> var n = 2
mcfpp> print(n + 1)
mcfpp> :show
mcfpp> :show repl:main.mcfpp__top__
mcfpp> :undo
mcfpp> print(n * 5)
mcfpp> :quit
```

第一次 `print` 生成的命令包含 `tellraw @a "3"`。这行命令显示了游戏将怎样输出 `3`。要观察实际的游戏状态，可以用[源码测试](./07source-tests)或在世界里执行数据包。

`:show` 只查看结果，所以 `:undo` 撤销的是 `print(n + 1)`。变量 `n` 仍是 `2`，下一次 `print` 生成的命令就会输出 `10`。

追加代码时，终端只显示新增命令。改写已有函数时，会显示受影响函数的完整内容。编译失败后可以继续使用之前的定义。

| 操作 | 效果 |
| --- | --- |
| `Tab` · `Ctrl+R` · `↑` | 补全名称和成员、搜索历史、取上一条输入 |
| `...>` · `Ctrl+C` | 继续多行输入、取消当前片段 |
| `:show` · `:show ID` · `:undo` | 列出函数、查看完整命令、撤销上一次成功提交的代码 |
| `:reset` · `:help` · `:quit` | 清空会话代码、查看帮助、退出 |

::: details 切换目标版本、加载已有工程或从脚本输入

| 命令 | 会话行为 |
| --- | --- |
| `mcfpp repl --mc-version 1.21.8 -O0` | 独立会话，目标版本为 1.21.8，优化等级为 0 |
| `mcfpp repl --project . --locked --offline` | 加载当前工程的目标、源码、依赖和本地 MNI。需要有效锁文件和完整缓存。修改工程文件后需重启会话 |
| `echo "print(6 * 7)" \| mcfpp repl` | 从管道读取 UTF-8 源码，编译结果写入标准输出，诊断写入标准错误 |

会话退出时清理临时产物，历史保存在 `~/.mcfpp/repl.history`。

:::

## 按任务选择命令

下表省略了开头的 `mcfpp`。例如，`test --list` 的完整命令是 `mcfpp test --list`。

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
