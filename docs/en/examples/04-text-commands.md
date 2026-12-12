# 04 · From chat components to scoreboard commands

`rewardLabel` combines a gold name, a green score, hover text and a suggested command. `Text.translatable` supplies a translation key, arguments and fallback text. The command block then writes the same MCFPP variable to a Minecraft scoreboard.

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

## Two uses of the same score

In chat, `rewardLabel` shows the value of `points` in green. Clicking the message fills the chat input with the suggested command `/help`.

In the scoreboard command, `${points}` supplies the value written to `#points`. The `commandInterpolation` test reads back `25`, and the last command broadcasts `text-command-demo`.

The condition `matches 25` is fixed. If `points` were `24`, both the text and scoreboard would show `24` and the broadcast would be skipped.

The in-game entry point is `/function showcase.text:main`.

[Full source](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/04-text-commands/src/main/mcfpp/main.mcfpp) · [Tests](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/04-text-commands/src/test/mcfpp/text_test.mcfpp)
