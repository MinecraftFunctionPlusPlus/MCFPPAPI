# 05 · 复制 NBT 地址

`current` 最初指向 `first`。`saved` 复制这个地址，随后给 `current` 重新赋值只会把 `current` 指向 `second`。因此 `saved.set(21)` 修改的是 `first`。前面的 `increment` 对计分板地址做了相似的读写。

```mcfpp
    var current = nbtStorageRef<int>("showcase:references", "first")
    const saved = current
    current = nbtStorageRef<int>("showcase:references", "second")
    saved.set(21)
    saved.tryRead { value -> print(value) }

    const absent = nbtStorageRef<int>("showcase:references", "missing")
    var present = absent.tryRead { value -> print(value) }
    if (!present) { print("missing is different from zero") }
```

## 写入后各个地址的值

`addressCopiesKeepTheirTarget` 检查三处结果。计分板在 `increment` 之后为 `11`。`saved` 写入的 `first` 变为 `21`，`current` 现在指向的 `second` 仍为 `99`。

读取时，`tryRead` 关心的是路径是否存在。路径 `missing` 不存在时，它会跳过回调并返回 `false`。已有路径即使存着 `0`，也会进入回调。

游戏入口为 `/function showcase.references:main`。

## 用枚举保存回合状态

同一个入口还会把整数 `5` 写入 `roundInput`，再用 `NBTRef<RoundState>` 读成 `running`。运行 `/data get storage showcase:references roundOutput` 可以看到写回的字节 `5b`。`roundStateKeepsItsDeclaredBinding` 源码测试会检查这个标签的类型，并确认遇到未知值或缺失路径时保留上一次的输出。[枚举声明与绑定规则](../quickstart/advanced/enums)

[示例源码](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/tree/master/05-score-nbt/src/main/mcfpp) · [源码测试](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/tree/master/05-score-nbt/src/test/mcfpp)
