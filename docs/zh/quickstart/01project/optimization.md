# 函数优化与性能分析

::: tip 可以稍后阅读
正常构建会自动选择优化。只有在比较两次构建的命令差异，或定位重复执行的开销时，才需要调节这些选项。[构建记录](./04build-and-ir)介绍了下文用到的文件。
:::

想知道手写函数为什么消失，或一条命令为何保留，先对相同的工程比较两次[构建记录](./04build-and-ir)。以下命令适用于 0.2.0。

```sh
mcfpp build -O0 --dump-ir=baseline
mcfpp build -O2 --dump-ir=optimized
```

比较 `build/baseline/03-linked.ir` 和 `build/optimized/03-linked.ir`，再对照最终数据包里对应的 `.mcfunction`。`-O0` 执行生成数据包需要的转换。`-O1` 增加局部化简、函数调用和存储安排。默认的 `-O2` 还会尝试内联非递归调用。

```toml
[optimization]
level = 2
disabledPasses = ["automatic-inlining"]
```

把这一段加入 `mcfpp.toml` 可以单独关闭自动内联。临时实验可用 `mcfpp build --disable-pass=automatic-inlining`。检查完后删除该项，恢复默认决策。

## 开发版的原版函数优化

以下功能对应当前编译器源码。运行 `mcfpp build --help` 检查是否包含 `--profile-use`。0.2.0 发行包尚未提供这个选项。

例如工程提供管理员手动调用的 `demo:reset`，放在 `src/main/resources/data/demo/function/reset.mcfunction`。如果没有任何函数调用它，仍可把这个 ID 列为入口。将 `functionRoots` 放在配置的第一个表之前。

```toml
functionRoots = ["demo:reset"]
```

`functionRoots` 用于手写函数或随包原版函数。要把 MCFPP 函数导出给进度，使用 [`entrypoints`](./06vanilla-resources)。链接器追踪函数标签、进度奖励和 `schedule function` 的目标。内联后最后一处引用消失时，辅助函数可能被裁掉。

### 让一个随包函数库参与优化

假设 `libs/math.zip` 里有一个函数标签 `#math:sqrt`。如果运行时加载的成员与合并后的标签完全相同，可以把它列入顶层 `closedFunctionTags`。其他包会增删成员时，保持标签开放。

```toml
closedFunctionTags = ["#math:sqrt"]

[[packs]]
id = "math"
kind = "datapack"
path = "libs/math.zip"
bundle = true
optimize = true
```

工程手写函数默认参与优化。`optimize = true` 允许改写随包库的输出副本，前提是运行时使用这些函数版本。单独安装的包按未知调用处理。所有函数标签都作为入口保留。只有嵌套标签也全部封闭且成员可解析，编译器才知道完整的调用集合。

### 标出临时数据与回调范围

如果 `math:apply` 只在一次调用期间使用临时分数和 storage，并且宏参数 `run` 只能调用两个已知函数，在配置末尾添加下表。

```toml
[[vanillaContracts]]
function = "math:apply"
privateScores = ["#scratch math.ctx"]
privateStorage = ["math:work args"]
callbackTargets = { run = ["demo:on_value", "demo:on_empty"] }
```

- `#scratch math.ctx` 依次为分数持有者和记分项。`math:work args` 依次为 storage ID 与路径。调用结束后仍会读取的返回值和跨 tick 状态应留在共享数据中。
- `callbackTargets` 列出某个宏参数能调用的所有函数或标签。目标随输入变化且无法穷举时，省略此项，保留可能被调用的目标。

`-O1` 可以合并固定的分数运算、消除被覆盖的写入。`-O2` 还尝试内联与宏特化，即为已知实参生成可复用的函数体。用 `--disable-pass=vanilla-macro-specialization` 关闭特化。用 `--disable-pass=vanilla-functions` 关闭整组原版函数优化。`-O0` 和调试构建保留原版命令。

## 用实际运行记录调整 O2

1. 用 `mcfpp build -O2 --dump-ir` 生成 `build/ir/profile-map.json`。
2. 用 Datapack Sandbox 对这次生成的数据包录制一次有代表性的运行。将 `trace.jsonl` 和同一次构建的 `profile-map.json` 放入工程的 `profiles/demo/`。
3. 执行 `mcfpp build -O2 --profile-use=profiles/demo --dump-ir`，检查 `03-linked.ir` 中的来源、改写和保留原因。目标版本、函数内容、行号或命令无法匹配时，编译器使用静态估算。

运行记录只影响 O2 对复制与内联收益的判断。`[optimization.costs]` 提供相对权重。下面是默认值，数值必须有限且非负。前三种数据访问分别对应 storage、实体 NBT、玩家 NBT。宏的估价还考虑命令、基础开销、字符数和参数个数。

```toml
[optimization.costs]
command = 1.0
storage = 10.0
entityNbt = 60.0
playerNbt = 150.0
macroFunctionCommand = 1.0
macroBase = 1.0
macroCharacter = 0.01
macroArgument = 1.0
```
