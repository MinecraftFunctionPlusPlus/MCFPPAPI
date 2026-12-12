# 文本组件

`text` 是 Minecraft 可以显示的文本组件。它可以带颜色、翻译和点击动作。用 `Text.of` 把字符串、整数或布尔值变成文本。用 `print` 在游戏中显示。

## 给奖励消息加样式

```mcfpp api=mcfpp-lang,mcfpp-stdlib
import mcfpp.lang:*

@Run
func main() {
    var title = Text.of("Daily reward").color("gold").bold()
    var points = Text.of(25).color("green")
    var line = Text.join([title, points], Text.of(" + "))
    var tip = Text.of("Click to enter the help command")
    print(line.hover(tip).suggestCommand("/help"))
}
```

这段代码显示金色粗体标题和绿色的 `25`。鼠标移到消息上时会显示提示。点击消息会把 `/help` 填进聊天输入框，按回车才执行。

`color`、`bold` 和其他样式方法都返回一份新文本，可以接着调用下一个方法。用 `+` 连接两段文本。连接多段文本并插入分隔符时，用 `Text.join`。

## 显示翻译、按键和 JSON 文本

```mcfpp api=mcfpp-lang,mcfpp-stdlib
import mcfpp.lang:*

@Run
func main() {
    print(Text.of("Jump: ") + Text.keybind("key.jump"))
    print(Text.translatable("demo.welcome", [Text.of("Steve")], "Welcome, %s!"))
    print(Text.fromJson("{\"text\":\"Ready\",\"underlined\":true}"))
}
```

`Text.keybind` 显示玩家为跳跃设置的按键。`Text.translatable` 按客户端语言查找 `demo.welcome`，再用参数列表填入占位符。如果资源包没有这个翻译键，就显示 `Welcome, Steve!`。了解如何添加翻译文件，见[原版资源与入口](../../quickstart/01project/06vanilla-resources)。

| 想显示的内容 | 用法 |
| --- | --- |
| 字符串、整数或布尔值 | `Text.of(value)` |
| 已写好的 JSON 文本组件 | `Text.fromJson(json)` |
| 选择器匹配的实体名称 | `Text.selector("@a", Text.of(", "))` |
| 计分板中的分数 | `Text.score("#total", "demo_points")` |
| 命令存储中的 NBT | `Text.nbtStorage("demo:state", "message", false)` |

需要 JSON 字符串时，用 `message.toJson()`。点击动作还包括 `runCommand`、`openUrl` 和 `copyToClipboard`。在书中可以用 `changePage` 跳页。
