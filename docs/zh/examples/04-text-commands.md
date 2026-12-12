# 04 · 从聊天组件到计分板命令

`rewardLabel` 组合金色名称、绿色分数、悬停说明和点击建议。`Text.translatable` 接收翻译键、参数列表和后备字符串。接下来的命令块把同一个 MCFPP 变量写入 Minecraft 计分板。

```mcfpp api=mcfpp-lang,mcfpp-stdlib
@Run
func main() {
    var points = 25
    print(rewardLabel("任务奖励", points))
    print(Text.of("跳跃键：") + Text.keybind("key.jump"))
    print(Text.translatable("showcase.welcome", [Text.of("Steve")], "Welcome, %s!"))
    /{
        scoreboard objectives add showcase_text dummy
        scoreboard players set #points showcase_text ${points}
        execute if score #points showcase_text matches 25 run say text-command-demo
    }
}
```

各个文本方法的用法见[文本组件](../api/stdlib/text)。

## 同一个分数的两种用途

聊天栏中，`rewardLabel` 用 `points` 显示绿色的分数。点击这段文字会把建议命令 `/help` 填进输入框。

计分板命令中的 `${points}` 把数值写到 `#points`。测试 `commandInterpolation` 读到的就是 `25`，最后一条命令也会广播 `text-command-demo`。

这里 `matches 25` 是固定条件。假如 `points` 为 `24`，文本和计分板都会显示 `24`，广播就不会触发。

游戏入口为 `/function showcase.text:main`。

[完整源码](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/04-text-commands/src/main/mcfpp/main.mcfpp) · [测试](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/04-text-commands/src/test/mcfpp/text_test.mcfpp)
