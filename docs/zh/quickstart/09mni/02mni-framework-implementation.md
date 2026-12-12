# 原生 MNI 参数与返回值

在 [Kotlin MNI 工程](./01mni-framework)里添加一个原生函数。让它选择两个输入之一。调用者提供一个编译期布尔值，候选数字可以在游戏中才确定。

## 编写提供者

`src/main/kotlin/example/mni/Numbers.kt`

```kotlin api=kotlin-mni
package example.mni

import top.mcfpp.annotations.MNIFunction
import top.mcfpp.mni.NativeCallContext

object Numbers {
    @JvmStatic
    @MNIFunction(normalParams = ["int"], parameterNames = ["value"], returnType = "int")
    fun keep(context: NativeCallContext) {
        context.publishResult(context.argument(0))
    }
}
```

先用这个最小的 `keep` 验证参数和返回值通路。方法只有一个 JVM 参数 `NativeCallContext`。`normalParams` 描述 MCFPP 输入，`parameterNames` 的顺序与之对应。`publishResult` 将候选值交还编译器，无需在 Kotlin 读取运行时整数。

## 显式绑定并调用

`src/main/mcfpp/main.mcfpp`

```mcfpp
func keep(value: int): int = example.mni.Numbers.keep

func choose<first: bool>(a: int, b: int): int {
    if first { return keep(a) }
    return keep(b)
}

@Run
func main() {
    external current: int = 12
    print(choose<true>(current, 7))
    print(choose<false>(current, 7))
}
```

运行 `mcfpp build` 后调用入口，预期依次打印 `12` 和 `7`。`choose` 在 MCFPP 中处理只读条件，两个分支复用同一个原生入口。Kotlin 方法名、包名和绑定右侧要一致。

## 对齐签名

| 源语言 | 注解 | Kotlin 中访问 |
| --- | --- | --- |
| `func keep(value: int)` | `normalParams = ["int"]` | `context.argument(0)` |
| `func f<N: int>(x: int)` | `readOnlyParams = ["int"], normalParams = ["int"]` | `N` → `argument(0)` · `x` → `argument(1)` |
| `: int` | `returnType = "int"` | `context.publishResult(value)` |
| `func ready()` | `@MNIFunction` | 仍接收一个上下文，Kotlin 返回 Unit |

参数从 0 开始，先只读、后普通。Kotlin 的 `object` 方法使用 `@JvmStatic`，公开且返回 JVM `void`。要在游戏里生成计算或调用用户回调，见[结构化宏](../mni-macros/overview)。要生成原版命令，见[命令生成](./05access)。
