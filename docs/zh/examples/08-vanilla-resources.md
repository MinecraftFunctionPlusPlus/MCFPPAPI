# 08 · 让进度奖励调用 MCFPP

`use_spyglass.json` 把原版奖励函数设为 `showcase.resources:on_use`。`mcfpp.toml` 的 `[entrypoints]` 将这个稳定 ID 映射到 `showcase.resources:handleUse`。函数增加使用次数、显示可翻译的文本、调用手写的 `effects.mcfunction`，最后撤销进度，使它可以再次触发。

```mcfpp
@Run
func handleUse() {
    /scoreboard players add #uses showcase_resources 1
    print(Text.translatable("showcase.wand_used", [], "Spyglass callback received"))
    /function showcase.resources:effects
    /advancement revoke @s only showcase.resources:use_spyglass
}
```

## 望远镜的使用次数

`main` 初始化计分板。玩家使用望远镜触发进度时，游戏通过奖励函数把次数加一。`/scoreboard players get #uses showcase_resources` 可以读取当前次数。中英文消息来自构建生成的 `resources-resources` 资源包。

测试 `vanillaCallbackInvokesMcfpp` 直接调用公开入口，检查第一次调用后次数为 `1`。游戏里的进度负责决定何时调用这个入口。

游戏入口为 `/function showcase.resources:main`。

[完整源码](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/08-vanilla-resources/src/main/mcfpp/main.mcfpp) · [测试](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/08-vanilla-resources/src/test/mcfpp/resources_test.mcfpp) · [mcfpp.toml](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/08-vanilla-resources/mcfpp.toml)
