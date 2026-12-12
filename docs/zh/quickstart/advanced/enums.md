---
lastUpdated: true
---

# 枚举

一局游戏可以处于等待、进行中或已结束三种状态。用 `enum` 声明这些状态后，编译器就能检查传入函数的值是否属于 `RoundState`。

```mcfpp
enum RoundState { waiting, running=5b, finished }

func nextRound(state: RoundState): RoundState {
    if (state == RoundState.waiting) { return RoundState.running }
    return RoundState.finished
}

@Run
func main() {
    var state: RoundState = RoundState.waiting
    state = nextRound(state)
    print(state.identifier)
    print(state.value)
}
```

这段程序依次打印 `running` 和 `1`。完整的成员名是 `RoundState.running`。声明变量、传参、返回值或与已知枚举值比较时，只要目标枚举类型明确，就可以写成 `running`。同一枚举的成员支持 `==` 和 `!=`，也可以存入 `list<RoundState>`。两个枚举即使有同名成员、绑定了同一个值，也各自有独立的类型。

当前 CLI 在 `mcfpp build` 导出 `.mclib` 时，含简写成员名的函数体可能出现 `Unbound author-environment value`。遇到该错误时，在函数体内写出完整成员名，如上例的 `RoundState.waiting`。

## 成员的三个只读属性

| 表达式 | 类型 | 结果 |
| --- | --- | --- |
| `RoundState.running.value` | `int` | `1`，从零开始的声明序号 |
| `RoundState.running.identifier` | `string` | `"running"`，源码中的成员名 |
| `RoundState.running.data` | `nbt` | `5b`，声明中绑定的字节 |

省略 `=` 时，成员默认绑定自己的名字。因此 `RoundState.waiting.data` 是字符串 `"waiting"`。同一枚举内，每个成员名和 NBT 绑定都必须唯一。数值按精确值比较，`5b`、`5` 和 `5.0d` 会冲突。复合标签必须包含完全相同的键和值，键的顺序可以不同；列表则按位置逐项比较。嵌套数值也遵守同一规则。

## 与原版数据包交换状态

```mcfpp
enum RoundState { waiting, running=5b, finished }

@Run
func main() {
    /data modify storage showcase:references roundInput set value 5
    var input = nbtStorageRef<RoundState>("showcase:references", "roundInput")
    var output = nbtStorageRef<RoundState>("showcase:references", "roundOutput")
    input.tryRead { state ->
        output.set(state)
        print(state.identifier)
    }
}
```

`NBTRef<RoundState>` 读取原版 storage 中的整数 `5`，找到成员 `running`，并将它按声明写回为字节 `5b`。在游戏中执行 `/data get storage showcase:references roundOutput` 可以查看实际标签。若输入为 `99` 或路径缺失，`tryRead` 返回 `false` 并跳过回调，已有输出会保留。

在 IDEA 或使用 MCFPP LSP 的编辑器里，输入 `RoundState.` 可以选择成员，输入回调里的 `state.` 可以选择三个只读属性。对简写成员执行“转到定义”会定位到对应的枚举声明。[可运行示例与源码测试](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/tree/master/05-score-nbt)

## 迁移旧数据

旧版编译器把省略绑定的成员保存为整数 `0`。含重复绑定的旧 `.mclib` 需要从源码重新编译。如果世界数据已用同一个 `0` 表示多个成员，迁移时需要结合保存位置或其他游戏状态确定原成员。
