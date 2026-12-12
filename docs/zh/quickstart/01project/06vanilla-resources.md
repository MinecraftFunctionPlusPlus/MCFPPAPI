# 原版文件、外部包与函数入口

::: tip 可以稍后阅读
只有 `.mcfpp` 源文件的工程可以直接使用[普通入口](../02base/04top-statements)。当进度奖励需要调用函数，或工程要带上现成的资源包时，再查对应小节。
:::

MCFPP 工程可以同时包含 `.mcfpp`、手写 `.mcfunction`、进度和资源包。下面从一个空的 `demo` 工程开始。完成后，授予进度会调用 MCFPP，再由 MCFPP 调用手写函数。

## 从进度调用 MCFPP

在 `mcfpp.toml` 末尾添加映射。左侧为原版资源 ID，右侧为区分大小写的源码声明。

```toml
[entrypoints]
"demo:on_use" = "demo:handleUse"
```

用下面的内容替换 `src/main/mcfpp/main.mcfpp`。

```mcfpp
@Run
func handleUse() {
    print("Received")
    /function demo:effects
    /advancement revoke @s only demo:use_wand
}
```

创建 `src/main/resources/data/demo/function/effects.mcfunction`。原版函数文件里的命令直接以命令名开头。

```mcfunction
say Spark
```

创建 `src/main/resources/data/demo/advancement/use_wand.json`。`impossible` 让你通过命令精确控制触发时机。

```json
{
  "criteria": { "manual": { "trigger": "minecraft:impossible" } },
  "rewards": { "function": "demo:on_use" }
}
```

运行 `mcfpp build`，安装 `build/demo`，在游戏中执行 `/reload` 和 `/advancement grant @s only demo:use_wand`。应依次看到 `Received` 和 `Spark`。最后一条命令撤销进度，方便再次触发。要根据物品使用触发，见[示例 08](../../examples/08-vanilla-resources)。

导出目标须为唯一、公开、无参数、返回 `void` 且有入口注解的普通顶层函数。手动触发使用 `@Run`。公开 ID 要与生成的 `demo:handle_use` 不同。包装函数负责调用帧，沿用原版执行者和位置。标签、进度和手写函数都能使用同一个公开 ID。

## 导入目录或 ZIP

每个包的根目录要有 `pack.mcmeta`。在工程的 `mcfpp.toml` 末尾为每个实际存在的包添加一段。

```toml
[[packs]]
id = "effects"
kind = "datapack"
path = "packs/effects"

[[packs]]
id = "models"
kind = "resourcepack"
path = "packs/models.zip"

[[packs]]
id = "world"
kind = "datapack"
path = "packs/world.zip"
bundle = false
```

- `id` 在工程内唯一，以小写字母或数字开头，其余字符可含 `_` 和 `-`。路径相对于工程根目录。资源 ID 取自包内目录，例如 `data/effects/function/spark.mcfunction` 用 `/function effects:spark` 调用。
- 编译器按目标版本选择有效的覆盖目录（overlay）。默认打包依赖，主包的 `pack.mcmeta` 加载 `mcfpp_dep_<id>/data/` 或 `mcfpp_dep_<id>/assets/`。
- `bundle = false` 保留资源检查和编辑器导航，运行时单独安装原包。需要原包 `filter.block` 或 `features.enabled` 的效果时用此方式。
- 工程的 `src/main/resources/assets/<namespace>/` 或打包依赖提供 assets 时会输出 `build/demo-resources`，在客户端 `resourcepacks` 中启用它。移除所有 assets 后，下一次成功构建会清理旧资源包。

开发版可以为随包数据包开启 `optimize = true`。如果还需要从聊天栏手动调用包里的函数，参见[保留入口与优化原版函数](./optimization)。

## 标明字符串参数的资源种类

```mcfpp
func showBlock(@Resource("block") id: string) {
    print(id)
}

@Run
func main() {
    showBlock("minecraft:stone")
    showBlock("#minecraft:logs")
}
```

`@Resource` 标在普通 `string` 参数上。还可以指定 `effect`、`dimension`、`loot_table` 或 `function`。省略命名空间时使用 `minecraft`，`#` 表示标签。IDEA 和 LSP 会按类型提供补全和跳转。编译器对已知实参查找资源，找不到时给出警告。动态字符串可在运行期提供。原版目录覆盖 1.21.8、26.1、26.2 和 26.3。

## 处理冲突和缺失引用

普通文件同路径会报告来源。允许工程 data 文件覆盖某个路径时，在 TOML 第一个表之前写 `resourceOverrides = ["demo/function/example.mcfunction"]`。公开入口不可覆盖。函数标签合并去重并保留初始化与 tick 条目。依赖标签按声明顺序合并，`replace` 清除前序依赖的条目，主包条目先执行。

无效 JSON、已识别的本工程静态资源引用缺失及文件冲突会阻止输出更新，保留上次成功构建的包。排查时同时确认资源种类和命名空间，例如进度奖励查找函数，模型父级查找模型。动态 ID 和可选标签成员需要在游戏中验证。
