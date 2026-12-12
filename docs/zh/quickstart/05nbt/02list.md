---
lastUpdated: true
---

# 列表

列表把同一类值按顺序放在一起。`list<int>` 表示一列整数，比如几项奖励的分数。尖括号里的 `int` 说明其中每一项都应是整数。

读取某一项时，用方括号指定它的位置，这个位置叫作**索引**。索引从 `0` 开始，所以在 `[10, 20]` 中，第一个值是 `10`，对应索引 `0`。

## 增删元素后的位置

列表的长度和元素的位置都会随内容改变。`add` 把一个值放在末尾，`removeAt` 删除指定位置的值。

```mcfpp api=mcfpp-lang,mcfpp-stdlib symbols=mcfpp.lang:print,mcfpp.lang:list.add,mcfpp.lang:list.removeAt,mcfpp.lang:list.size,mcfpp.lang:list.indexOf
@Run
func main() {
    var rewards: list<int> = [10, 20]
    rewards.add(30)
    rewards.removeAt(0)

    print(rewards[0])
    print(rewards.size())
    print(rewards.indexOf(30))
    print(rewards.indexOf(99))

    for (reward: rewards) {
        print(reward)
    }
}
```

最初的列表是 `[10, 20]`。添加 `30` 后变成 `[10, 20, 30]`。删除索引 `0` 处的 `10` 后，后面的元素依次前移，列表变成 `[20, 30]`。

因此，前两次打印得到首项 `20` 和长度 `2`。后两次是在按值查找位置。`30` 的索引是 `1`，`99` 不在列表中，所以返回 `-1`。最后的 `for` 依次打印 `20` 和 `30`。

有重复元素时，`indexOf` 返回第一个匹配的位置，`lastIndexOf` 返回最后一个。找不到时两者都返回 `-1`。

## 常用方法

| 方法 | 作用 |
| --- | --- |
| `add(value)` | 添加到末尾 |
| `prepend(value)` | 添加到开头 |
| `addAll(values)` | 添加一组元素 |
| `insert(index, value)` | 插入元素 |
| `removeAt(index)` | 删除指定位置 |
| `remove(value)` | 删除匹配元素 |
| `contains(value)` | 判断是否包含值 |
| `indexOf(value)` | 查找索引 |
| `size()` | 读取元素数量 |
| `isEmpty()` | 判断是否为空 |
| `clear()` | 清空列表 |

列表赋值复制值。修改副本时，原列表保留自己的内容。持久游戏数据的更新使用[地址引用](../02base/06references)。
