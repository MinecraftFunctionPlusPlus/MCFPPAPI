---
lastUpdated: true
---

# MNI 宏入门：用 Kotlin 生成代码

::: tip 可以稍后阅读
如果只是从 MCFPP 调用标准库，了解函数签名就够了。这里讲的是库作者如何让一次调用生成一段代码。示例沿用 [Kotlin MNI 工程](../09mni/01mni-framework)的目录结构。
:::

MNI 宏在编译期运行 Kotlin，通过类型化代码树生成 MCFPP/Minecraft 的运行时代码。API、DSL、示例和工程模板以 Kotlin 为主要设计对象；Java 可以调用生成的 JVM 方法。

## 创建工程

使用 JDK 25：

```sh
mcfpp init hello-mni --mni
cd hello-mni
mcfpp build
mcfpp test
```

provider 放在 `src/main/kotlin`，JUnit 测试放在 `src/test/kotlin`。默认的 `answer()` 宏及目录说明见 [MNI 工程](../09mni/01mni-framework)。

## 实现一个加一宏

创建 `src/main/kotlin/example/macros/ScoreMacros.kt`：

```kotlin api=kotlin-mni
package example.macros

import top.mcfpp.annotations.MNIMacro
import top.mcfpp.mni.api.*

object ScoreMacros {
    @JvmStatic
    @MNIMacro(
        normalParams = ["int"],
        returnType = "int"
    )
    fun addOne(context: MacroContext, value: Value<IntT>): Expr<IntT> =
        context.quote.expression(context.types().intType()) {
            yield(value.value + 1)
        }
}
```

| 类型或写法 | 含义 |
| --- | --- |
| `MacroContext` | 此次展开的代码、类型、诊断和资源服务 |
| `IntT` | MCFPP 整数的宿主类型标记 |
| `Value<IntT>` | 调用方已求值并绑定一次的整数 |
| `Expr<IntT>` | 执行后产生整数的代码 |
| `yield(...)` | 指定当前表达式区域的结果 |

`value.value` 和 `+ 1` 是 `CodeScope` 内的 DSL 操作。Kotlin 在构建时建立加法节点，游戏运行时读取输入并计算。完整操作表见 [Kotlin DSL API](/zh/api/kotlin-dsl)。

## 让宏具有可调用的名字

在 MCFPP 中显式声明，格式与 MNI 函数相同：

```mcfpp
func addOne(value: int): int = example.macros.ScoreMacros.addOne
```

CLI 构建的 provider 会自动加入类加载器；独立 JAR 使用 `mcfpp.toml` 中的 `jars`。`@MNIMacro` 只描述 JVM 实现；每个可调用的宏都需要源码声明，`injectedBy` 不会自动暴露宏。

```mcfpp
@Run
func main() {
    external score: int = 10
    print(addOne(score))
}
```

预期输出为 `11`。公开名称、参数名和命名空间由 MCFPP 声明决定，可以用不同名称绑定同一个 JVM 方法。参数类型与返回类型必须和注解匹配；参数模式由 JVM 包装类型推导。

## 宏在什么时候运行

编译器在构建数据包时调用 Kotlin 方法。把方法写成公开的 JVM 静态方法，第一个参数用 `MacroContext`。如果方法在 `object` 或伴随对象里，加上 `@JvmStatic`。写顶层函数时，可以用 `@file:JvmName("ScoreMacros")` 指定绑定要用的类名。

`void` 宏返回一段代码 `Block`。有返回值的宏返回表达式 `Expr<T>`，用 `yield` 提供结果。每次生成代码时，编译器会执行一次构造代码的回调。在这次回调中使用它提供的对象和变量。

用 Kotlin 的 `if`、`for` 决定生成哪些代码。要把判断和循环写进数据包，用 DSL 的 `ifThen`、`whileLoop`。

## 阅读顺序

1. [参数和表达式](./parameters)：值、常量、位置句柄和公开地址。
2. [循环和回调](./callbacks)：INLINE、累加器与局部 return。
3. [实体、位置和计分板](./minecraft)：Minecraft 执行上下文。
4. [诊断、辅助函数和资源](./services)：组织宏库。
5. [模板处理器](./declarations)：生成实例方法。

实际 Kotlin provider 位于编译器仓库 `examples/mni/*/provider/kotlin`。在该仓库根目录运行 `./gradlew test --tests top.mcfpp.test.MniLambdaMigrationTest` 可检查 repeat、raycast 等示例；Windows 使用 `gradlew.bat`。
