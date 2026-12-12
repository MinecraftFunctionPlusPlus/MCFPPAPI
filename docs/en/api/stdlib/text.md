# Text components

A `text` value is a Minecraft text component. It can contain styles, translations, and click actions. Use `Text.of` to turn a string, integer, or boolean into text. Use `print` to display it in the game.

## Style a reward message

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

The message displays a bold gold title and a green `25`. Hover over it to see the tip. Click the message to put `/help` in the chat input, then press Enter to run it.

Style methods such as `color` and `bold` return new text, so you can chain calls. Use `+` to combine two text values. Use `Text.join` to insert a separator between several values.

## Display translations, key bindings, and JSON text

```mcfpp api=mcfpp-lang,mcfpp-stdlib
import mcfpp.lang:*

@Run
func main() {
    print(Text.of("Jump: ") + Text.keybind("key.jump"))
    print(Text.translatable("demo.welcome", [Text.of("Steve")], "Welcome, %s!"))
    print(Text.fromJson("{\"text\":\"Ready\",\"underlined\":true}"))
}
```

`Text.keybind` shows the player's jump key. `Text.translatable` finds `demo.welcome` in the client's language and fills its placeholders with the arguments. If the resource pack lacks that key, the text reads `Welcome, Steve!`. See [Vanilla resources and entry points](../../quickstart/01project/06vanilla-resources) to add a translation file.

| Content | Usage |
| --- | --- |
| A string, integer, or boolean | `Text.of(value)` |
| An existing JSON text component | `Text.fromJson(json)` |
| Names of entities matching a selector | `Text.selector("@a", Text.of(", "))` |
| A scoreboard score | `Text.score("#total", "demo_points")` |
| NBT in command storage | `Text.nbtStorage("demo:state", "message", false)` |

Use `message.toJson()` to get a JSON string. Other click actions include `runCommand`, `openUrl`, and `copyToClipboard`. Use `changePage` to go to a page in a book.
