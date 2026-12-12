# 08 · Call MCFPP from an advancement reward

`use_spyglass.json` names `showcase.resources:on_use` as its reward function. The `[entrypoints]` table in `mcfpp.toml` maps that stable ID to `showcase.resources:handleUse`. The handler increments the use count, prints translated text, calls the handwritten `effects.mcfunction` and revokes the advancement so it can trigger again.

```mcfpp
@Run
func handleUse() {
    /scoreboard players add #uses showcase_resources 1
    print(Text.translatable("showcase.wand_used", [], "Spyglass callback received"))
    /function showcase.resources:effects
    /advancement revoke @s only showcase.resources:use_spyglass
}
```

## Counting spyglass uses

`main` initializes the scoreboard. When using a spyglass triggers the advancement, the reward function adds one to the count. The command `/scoreboard players get #uses showcase_resources` reads the current value. The generated `resources-resources` pack supplies the Chinese and English translations.

The `vanillaCallbackInvokesMcfpp` test calls the public entry point directly and checks that the first call brings the count to `1`. In the game, the advancement determines when to call that entry point.

The in-game entry point is `/function showcase.resources:main`.

[Full source](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/08-vanilla-resources/src/main/mcfpp/main.mcfpp) · [Tests](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/08-vanilla-resources/src/test/mcfpp/resources_test.mcfpp) · [mcfpp.toml](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/08-vanilla-resources/mcfpp.toml)
