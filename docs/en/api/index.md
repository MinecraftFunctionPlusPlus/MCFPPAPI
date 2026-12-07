---
lastUpdated: true
---

# API reference

## MCFPP standard library

Browse the [standard library reference](./reference/) for functions and overloads by namespace. The guides below provide complete examples.

| API | Use |
| --- | --- |
| [Text components](./stdlib/text) | Style text, display translations, and add click actions |
| [Scoreboards, teams, and game time](./stdlib/game) | Create objectives, manage teams, convert times, and draw random numbers |
| [Lists](../quickstart/08nbt/02list) and [dictionaries](../quickstart/08nbt/03dict) | Add, remove, and find elements |
| [Math functions](../quickstart/minecraft/math) | Take roots, round, interpolate, and use trigonometry |
| [Entity templates](../quickstart/minecraft/entity-templates) | Summon an entity and keep its reference |

## Kotlin MNI

MNI APIs, the DSL, and project templates prioritize Kotlin. Java can call the generated JVM methods. Start with a [Kotlin MNI project](/en/quickstart/11mni/01mni-framework).

| API | Purpose |
| --- | --- |
| [Kotlin DSL](./kotlin-dsl) | Quote, expressions, location writes, control flow, calls, and contexts |
| [MNIMacro](./annotation/mnimacro) | Structured macro entries and input modes |
| [MNIFunction](./annotation/mnifunction) | Native entries, compiler values, and result wrappers |
| [MNIAccessor](./annotation/mniaccessor) / [MNIMutator](./annotation/mnimutator) | Native property access |
| [MNIMember](./annotation/mnimember) | Member metadata |
| [InsertCommand](./annotation/insertcommand) / [Command](./class/command) | Native command construction |

Structured macros use `top.mcfpp.mni.api` and construct code through `MacroContext`, `Value<T>`, `Expr<T>`, and `Block`. Native `@MNIFunction` entries use `Var` subclasses, `ValueWrapper`, or `NativeCallContext`. Each entry protocol validates its own signature.

The current macro API version is `ApiVersion.VERSION = "0.2.0-experimental"`, independent of the compiler release. Providers can check it with `ApiVersion.isCompatibleWith("0.2")`.

See the [macro tutorial](/en/quickstart/mni-macros/overview) and [public address inputs](/en/quickstart/mni-macros/parameters).
