---
lastUpdated: true
---

# 原版资源协同

MCFPP、原版数据包和客户端资源可以放在一个工程里：

```text
src/main/mcfpp/main.mcfpp
src/main/resources/data/demo/function/effects.mcfunction
src/main/resources/data/demo/advancement/use_wand.json
src/main/resources/assets/demo/items/wand.json
src/main/resources/assets/demo/models/item/wand.json
src/main/resources/assets/demo/textures/item/wand.png
```

执行 `mcfpp build`，在默认配置下将会得到 `build/<name>` 数据包和 `build/<name>-resources` 资源包。将前者安装到世界的 `datapacks`，后者放入客户端的 `resourcepacks` 并启用。若没有 assets 文件时，则不会生成资源包。

## 让进度调用 MCFPP

MCFPP会尽量保证函数的声明符合原本的命名空间规范，但是保险起见，仍然建议在 `mcfpp.toml` 中显式导出一个入口：

```toml
[entrypoints]
"demo:on_use" = "demo:handleUse"
```

```mcfpp
func handleUse() {
    print("Used the wand")
    /function demo:effects
    /advancement revoke @s only demo:use_wand
}
```

进度 JSON 中可以使用 `"rewards": {"function": "demo:on_use"}` 调用 MCFPP 导出的函数。

被导出的目标函数必须是**唯一、公开、无参数、返回 void 的普通顶层函数**。导出的命名空间ID需要遵循原版资源 ID 规则，并与生成函数的 ID 不同。在本例中 `handleUse` 的内部函数为 `demo:handle_use`，公开 ID 为 `demo:on_use`。

## 插件和构建诊断

IDEA 插件从 0.6.0 开始，对已识别的命令和 JSON 资源字段提供类型相关的补全、跳转、缺失引用提示和资源文件重命名更新。对于公开导出的入口，能够直接跳转到 MCFPP 声明，并在重命名声明时更新 TOML 目标，供原版调用的公开 ID 保持稳定。

普通资源与编译产物同路径时构建失败。确实需要时，在 TOML 第一个表之前声明 `resourceOverrides = ["demo/function/example.mcfunction"]`。公开入口不能覆盖。函数标签将合并和去重，其中编译器要求的初始化与 tick 条目保留。

若插件发现缺失的命名空间ID，只会给予警告，仍然会允许编译通过。

编译器仓库的 `examples/vanilla-integration` 提供完整示例。可以先用 `/advancement grant @s only demo:use_wand` 验证回调链，再测试物品使用。

[示例 08](../../examples/08-vanilla-resources)同样提供了原版资源协同的例子。
