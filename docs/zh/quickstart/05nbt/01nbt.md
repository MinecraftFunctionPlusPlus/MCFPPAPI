---
lastUpdated: true
---

# NBT 数据

NBT 是 Minecraft 保存数据的树状格式。NBT 对象按名称保存数据，列表按顺序保存元素。MCFPP 根据字面量推断对象、列表和数组等类型。

```mcfpp
@Run
func main() {
    var position = {x: 5, z: 8}
    var rewards = [10, 20, 30]

    print(position.x)
    print(rewards[0])
}
```

这段代码依次打印 `5` 和 `10`。用点号访问对象的字段，用整数索引读取列表。在对象字面量中直接写字段名，例如 `{title: "Round one"}`。需要用字符串查找键时，把对象赋给 `dict<T>` 变量，再用 `dictionary["key"]` 访问。

整数数组采用 SNBT 写法：

```mcfpp
@Run
func main() {
    var values = [I; 1, 2, 3]
    print(values)
}
```

编译器知道数据布局时，会检查字段和索引。读取外部 storage、实体或方块的数据时，使用 [`NBTRef<T>.tryRead`](../02base/06references) 处理数据存在性。

字段固定时，使用[数据模板](../06template/01define)描述结构。元素类型固定时，使用[列表](./02list)或[字典](./03dict)。

## 合并两份 NBT

`merge` 返回合并后的副本。同名字段以右侧为准。如果两边都是 NBT 对象，`merge` 会继续合并其中的字段。

```mcfpp api=mcfpp-lang,mcfpp-stdlib symbols=mcfpp.lang:nbt.merge,mcfpp.lang:print
@Run
func main() {
    var base: nbt = {pos: {x: 5, z: 8}}
    var changes: nbt = {pos: {z: 12}}
    var merged = base.merge(changes)
    print(merged)
}
```

`merged` 中 `x` 是 `5`，`z` 是 `12`。`base` 中的 `z` 仍是 `8`。用 [`dict.merge`](./03dict) 时，方法会直接修改调用它的字典。
