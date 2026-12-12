# 字符串处理

`string` 表示一段文字。两个字符串可以用 `+` 连接，例如 `"demo:" + "blue"` 得到 `"demo:blue"`。需要颜色、翻译键或点击事件时，可以用 [`text` 组件](/zh/api/stdlib/text)。

字符串的方法写在点号后面。`"Blue".lowercase()` 返回新字符串 `"blue"`。多个方法连续出现时，可以从左向右读，前一个方法的结果会交给下一个方法。

## 拆分一条配置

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

`trim()` 去掉两端空白，留下 `"Blue:12"`。`split(":")` 再按冒号把它分成一个[列表](../05nbt/02list)，其中 `parts[0]` 是 `"Blue"`，`parts[1]` 是 `"12"`。

第一项转为小写后打印 `blue`。第二项是文字，先转为整数再加一，得到 `13`。`toIntOrElse { 0 }` 里的 `{ 0 }` 指定了转换失败时的结果。比如第二项是 `"bad"` 时，计算的是 `0 + 1`。如果输入里可能没有冒号，访问第二项前还需要检查列表长度。

## 查找、截取与替换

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

`indexOf` 从零计数，找不到时返回 `-1`。`substring` 包含起点、排除终点。三行依次为 `BLUE`、`demo:gold`、`demo:blue`。这些方法返回新字符串。若要保存替换结果，写 `key = key.replace("blue", "gold")`。

| 目的 | 表达式 |
| --- | --- |
| 判断空串 | `value.isEmpty()` · `value.isNotEmpty()` |
| 匹配前缀、后缀或子串 | `key.startsWith("demo:")` · `key.endsWith("blue")` · `key.contains(":")` |
| 拼接 | `"demo:" + name` · `"demo:".contact(name)` |
| 转成文本组件 | `key.toText()` · `Text.of(key)` |
| 插入命令 | [`/say ${key}`](./05original-command) |

静态配置可直接写在源码里。需要处理来自世界的运行时字符串时，先确认相应方法对动态值的支持，再用[源码测试](../01project/07source-tests)检查实际输入。
