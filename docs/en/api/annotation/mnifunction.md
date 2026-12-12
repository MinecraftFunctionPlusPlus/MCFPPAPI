# MNIFunction

`top.mcfpp.annotations.MNIFunction` describes a native method invoked during compilation. In MCFPP 0.2.0 the method must be public and static, return JVM `void` and take exactly one `top.mcfpp.mni.NativeCallContext`.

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

Build in a project with MNI enabled. The entry prints `42`. `returnType` describes the MCFPP result and `publishResult` supplies the value. A function returning `void` in MCFPP can emit commands directly.

| Field | Purpose |
| --- | --- |
| `readOnlyParams` | Types of the readonly arguments inside angle brackets |
| `normalParams` | Ordinary parameter types |
| `parameterNames` | Public names matching `normalParams` in order. Generated if omitted |
| `caller` | Member receiver type, default `void` |
| `returnType` | Source result type, default `void` |
| `genericType` | Generic parameter names |
| `identifier` | Registration name. Defaults to the JVM method name |
| `override` · `tag` | Member override and tags |

`context.argument(i)` indexes readonly arguments first, then ordinary ones. See [native arguments and results](/en/quickstart/11mni/02mni-framework-implementation), [MNIAccessor](./mniaccessor) and [MNIMutator](./mnimutator). [MNIMacro](./mnimacro) uses `MacroContext` and typed wrappers.
