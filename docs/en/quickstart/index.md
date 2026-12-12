---
prev: false
next:
  text: Create a project
  link: /en/quickstart/01project/01create-project
---

# MCFPP developer guide

MCFPP compiles typed functions, data and vanilla commands into a datapack you can install in a Minecraft Java world. These guides use **MCFPP 0.2.0, JDK 25 and Minecraft 26.3**.

## Start here

1. [Create a project](./01project/01create-project), run `mcfpp build` and see `Hello MCFPP!` in game.
2. [Walk through a complete function](../overview) that calculates a reward with variables, a loop and a condition.
3. [Write a test](./01project/07source-tests) in a fresh world and inspect it with [breakpoints or a render preview](./01project/debugging).

To inspect generated commands, use [`mcfpp repl`](./01project/cli). The [Playground](/en/playground) runs MCFPP 0.1.0 in the browser and targets Minecraft 26.3. Use the local CLI for 0.2.0 entry points, vectors, entity pools and complete projects.

## Check your project for 0.2.0

| If your project uses | What to check |
| --- | --- |
| Manual entries and advancement callbacks | [`@Run` and load timing](./02base/04top-statements) · [`entrypoints`](./01project/06vanilla-resources) |
| Optional data | [Missing sources, explicit removal and callbacks](./advanced/nullable) |
| Entity or block fields | [`dat()` · `path<T>()` · `view<S>()`](./minecraft/projections) |
| Movement and rotation | [Vectors and quaternions on 26.3](./minecraft/vectors) |
| Per entity tasks | [Entity pools on 26.2 and 26.3](./minecraft/entity-pools) |
| External packs | [`[[packs]]` · `bundle` · overlay](./01project/06vanilla-resources) |
| Repeatable test scenes | [`@Test(scene)` · `fixture`](./01project/07source-tests) |
| Library and Kotlin provider releases | [`mcfpp submit --dry-run`](./10library/02export-library) |

## Find a language feature

| Task | Guide |
| --- | --- |
| Store and calculate values | [Variables and types](./02base/01variables) · [Operators](./02base/expressions) · [Conversions](./advanced/conversions) |
| Organize execution | [Control flow](./02base/03logic-statements) · [File order](./02base/04top-statements) · [Namespaces](./03namespace/01namespace) |
| Reuse logic | [Functions](./04function/01define-and-call) · [Arguments](./04function/02static-params) · [Defaults and extensions](./advanced/functions) · [Inlining](./04function/03inline-function) |
| Pass behavior | [Lambda](./04function/05lambda) · [`map` · `filter` · `fold`](./advanced/collections) |
| Store multiple values | [NBT](./08nbt/01nbt) · [`list`](./08nbt/02list) · [`dict`](./08nbt/03dict) · [`map`](./08nbt/04map) · [Arrays and ranges](./advanced/containers) |
| Model a record | [Templates and factories](./09template/01define-and-instantiate) · [Nesting](./09template/02template-nest) · [Properties](./advanced/members) · [Singletons](./09template/05object) |
| Share record fields | [Inheritance](./09template/06inheritance) · [Structural types](./advanced/structural-types) · [Unions and guards](./advanced/guards) |
| Define fixed options | [Enums](./advanced/enums) · [`const func`](./04function/04compiletime-function) |
| Generalize code | [Generic functions](./07generic/02generic_function) · [Generic templates](./07generic/03generic_class) · [Known values](./07generic/01concrete_var) · [`in` · `out`](./advanced/variance) |

## Work with Minecraft

- [Raw commands and interpolation](./02base/05original-command) · [Standard commands and resource IDs](./minecraft/commands) · [Command results](./minecraft/read-results)
- [Selectors and execution contexts](./minecraft/entities) · [Entity templates](./minecraft/entity-templates) · [Displays and scheduling](./minecraft/displays)
- [Score and NBT references](./02base/06references) · [Teams and time](../api/stdlib/game) · [Math](./minecraft/math)
- [Strings](./02base/strings) · [Chat and interactions](../api/stdlib/text) · [Standard library namespaces](../api/reference/)
- [Example projects](../examples/) · [Targets and conditional compilation](./minecraft-versions)

## Projects and extensions

- [Editors](./01project/03idea) · [`mcfpp.toml`](./01project/02config-file) · [Dependencies and locks](./10library/01import-and-use) · [Build and IR](./01project/04build-and-ir) · [Troubleshooting](./01project/05troubleshooting)
- [Comments](./02base/02comments) · [Export API docs](./13doc/01doc-comment)
- [Kotlin MNI project](./11mni/01mni-framework) · [Parameters and results](./11mni/02mni-framework-implementation) · [Generate commands](./11mni/05access) · [Gradle and tests](./12gradle/01gradle-configuration)
- [Macros and callbacks](./mni-macros/overview) · [Template processors](./mni-macros/declarations) · [Kotlin DSL](../api/kotlin-dsl) · [Annotations and APIs](../api/)
