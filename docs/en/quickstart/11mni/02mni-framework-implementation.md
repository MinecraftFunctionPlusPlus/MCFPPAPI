# Native MNI arguments and results

Add a native function to a [Kotlin MNI project](./01mni-framework). It selects one of two numbers. The caller chooses the branch at compile time and may supply numbers known only at runtime.

## Implement the provider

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

Start with `keep` to verify the argument and return path. The JVM method takes one `NativeCallContext`. `normalParams` describes the MCFPP inputs. `parameterNames` follows the same order. `publishResult` passes a value back to the compiler without requiring Kotlin to read a runtime integer.

## Bind and call it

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

Build with `mcfpp build` and invoke the entry. Expect `12` followed by `7`. `choose` handles the fixed condition in MCFPP. Both branches call the same native entry. Match the package and method name to the right hand side of the binding.

## Match signatures

| Source language | Annotation | Kotlin access |
| --- | --- | --- |
| `func keep(value: int)` | `normalParams = ["int"]` | `context.argument(0)` |
| `func f<N: int>(x: int)` | `readOnlyParams = ["int"], normalParams = ["int"]` | `N` → `argument(0)` · `x` → `argument(1)` |
| `: int` | `returnType = "int"` | `context.publishResult(value)` |
| `func ready()` | `@MNIFunction` | Still takes a context and returns Unit |

Indices start at zero with readonly arguments before ordinary ones. Use `@JvmStatic` on public Kotlin object methods returning JVM `void`. For generated expressions and user callbacks see [structured macros](../mni-macros/overview). For vanilla commands see [command generation](./05access).
