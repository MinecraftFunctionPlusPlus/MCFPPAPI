# Working with strings

Use `string` for player input, resource IDs or names. Use [`text` components](/en/api/stdlib/text) for color, translations or click actions.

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

`trim` removes surrounding whitespace. `split` produces two parts. `parts[0]` is `Blue`, which prints as `blue` after conversion. Parsing the second part and adding one yields `13`. Change `12` to `bad` to use the fallback `0` and print `1`. Check the list size before indexing if the delimiter can be absent.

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
