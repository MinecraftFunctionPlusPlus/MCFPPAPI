# 字符串处理

用 `string` 保存玩家输入、资源 ID 或名字。准备颜色、翻译键和点击事件时，用 [`text` 组件](/zh/api/stdlib/text)。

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

`trim` 去掉两端空白。`split` 得到两项，`parts[0]` 是 `Blue`。小写后打印 `blue`。第二项转为整数再加一，打印 `13`。把 `12` 改为 `bad`，转换失败后使用回调返回的 `0`，最终得到 `1`。如果分隔符也可能缺失，先检查列表大小再访问第二项。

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
