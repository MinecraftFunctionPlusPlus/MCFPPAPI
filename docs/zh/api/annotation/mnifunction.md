# MNIFunction

`top.mcfpp.annotations.MNIFunction` 描述构建时调用的原生方法。MCFPP 0.2.0 的注册器检查三个条件：方法公开且静态，返回 JVM `void`，并且只接收一个 `top.mcfpp.mni.NativeCallContext`。

```kotlin api=kotlin-mni
package example.mni

import top.mcfpp.annotations.MNIFunction
import top.mcfpp.core.lang.MCInt
import top.mcfpp.mni.NativeCallContext

object Answers {
    @JvmStatic
    @MNIFunction(returnType = "int")
    fun answer(context: NativeCallContext) {
        context.publishResult(MCInt(42))
    }
}
```

```mcfpp
func answer(): int = example.mni.Answers.answer

@Run
func main() {
    print(answer())
}
```

在启用 MNI 的工程中构建后，调用入口打印 `42`。`returnType` 描述 MCFPP 的结果，`publishResult` 提供具体值。源码返回 `void` 的函数可直接生成命令。

| 字段 | 作用 |
| --- | --- |
| `readOnlyParams` | 尖括号内的只读类型列表 |
| `normalParams` | 普通参数的类型列表 |
| `parameterNames` | 普通参数的公开名称，顺序与 `normalParams` 相同，省略时自动生成 |
| `caller` | 成员的接收者类型，默认 `void` |
| `returnType` | 源码结果类型，默认 `void` |
| `genericType` | 声明用到的泛型参数名 |
| `identifier` | 注册名，留空时使用 JVM 方法名 |
| `override` · `tag` | 成员覆盖和附加标记 |

`context.argument(i)` 先排列只读参数，再排列普通参数。完整示例见[原生参数与返回值](/zh/quickstart/09mni/02mni-framework-implementation)。属性读写见 [MNIAccessor](./mniaccessor) 和 [MNIMutator](./mnimutator)。[MNIMacro](./mnimacro) 使用 `MacroContext` 和类型化包装器。
