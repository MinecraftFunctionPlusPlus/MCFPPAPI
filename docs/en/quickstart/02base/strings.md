# Working with strings

A `string` holds text. The `+` operator joins strings, so `"demo:" + "blue"` gives `"demo:blue"`. Use [`text` components](/en/api/stdlib/text) for color, translations or click actions.

A dot introduces a method. For instance, `"Blue".lowercase()` returns a new string, `"blue"`. Read a chain of calls from left to right. Each method operates on the result of the previous one.

## Split a setting

```mcfpp api=mcfpp-reference
@Run
func main() {
    var raw = "  Blue:12  "
    var parts = raw.trim().split(":")
    var team = parts[0].lowercase()
    var points = parts[1].toIntOrElse { 0 }
    print(team)
    print(points + 1)
}
```

The call to `trim()` strips surrounding spaces, leaving `"Blue:12"`. Then `split(":")` divides it at the colon into a [list](../08nbt/02list). The first item, `parts[0]`, is `"Blue"` and the second, `parts[1]`, is `"12"`.

The first item prints as `blue` after conversion to lowercase. The second is text, so the program converts it to an integer before adding one to get `13`. In `toIntOrElse { 0 }`, the `{ 0 }` supplies a fallback. An input of `"bad"` would give `0 + 1`. If the colon itself could be missing, check the list size before reading the second item.

## Search, extract and replace

```mcfpp api=mcfpp-reference
@Run
func main() {
    var key = "demo:blue"
    var cut = key.indexOf(":")
    if cut >= 0 {
        var name = key.substring(cut + 1, key.length())
        print(name.uppercase())
    }
    print(key.replace("blue", "gold"))
    print(key)
}
```

`indexOf` counts from zero and returns `-1` for no match. `substring` includes the start and excludes the end. The output is `BLUE`, `demo:gold`, `demo:blue`. These methods return new strings. Assign `key = key.replace("blue", "gold")` to keep the replacement.

| Goal | Expression |
| --- | --- |
| Check for empty input | `value.isEmpty()` · `value.isNotEmpty()` |
| Match a prefix, suffix or substring | `key.startsWith("demo:")` · `key.endsWith("blue")` · `key.contains(":")` |
| Join strings | `"demo:" + name` · `"demo:".contact(name)` |
| Create a text component | `key.toText()` · `Text.of(key)` |
| Insert into a command | [`/say ${key}`](./05original-command) |

You can write fixed settings directly in source. For strings read from the world, check the method’s runtime support and exercise the actual input in a [source test](../01project/07source-tests).
