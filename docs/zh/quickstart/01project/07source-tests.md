# 源码测试与世界配置

::: tip 测试世界可以稍后了解
测试适合反复确认同一条规则，比如奖励有没有超过上限。熟悉[函数的参数和返回值](../04function/01define-and-call)就能读懂前面的示例。只有结果依赖玩家位置、时间等条件时，才需要指定测试世界。
:::

用测试固定一条玩法规则。下面的函数把奖励限制在 20 分，测试同时覆盖上限、普通分数和零分。把两个文件放在同一个工程中。

## 先写规则

`src/main/mcfpp/main.mcfpp`

```mcfpp
func capped(points: int): int {
    if points > 20 { return 20 }
    return points
}

@Run
func main() {
    print(capped(25))
}
```

`src/test/mcfpp/reward_test.mcfpp`

```mcfpp
import mcfpp.test:*

@BeforeEach
func prepare() {
    /scoreboard objectives add reward_test dummy
}

@Test
func capApplies() {
    assertEquals(20, capped(25), "cap")
    assertEquals(8, capped(8))
    assertEquals(0, capped(0))
}

@Test
func scoreExists() {
    var score = scoreRef("#player", "reward_test")
    score.set(capped(32))
    var found = score.tryRead { n -> assertEquals(20, n) }
    assertTrue(found)
}

@AfterEach
func cleanup() {
    /scoreboard objectives remove reward_test
}

@Test
@Disabled("Waiting for arena assets")
func arenaPreview() {}
```

`@Test`、`@BeforeEach`、`@AfterEach` 标记无参数、无泛型、返回 `void` 的普通顶层函数。每例使用全新的 Datapack Sandbox（DSB）世界，先运行加载标签，再按声明顺序执行同文件的准备函数、测试和收尾函数。禁用的测试参与编译和发现。

## 执行与定位失败

下载 [DSB CLI](https://dbs.afox.moe/workflows/installation.html)，把 `DSB_JAR` 设为 JAR 的完整路径，或传入 `--dsb-jar`。默认复用编译器的 Java，可通过 `DSB_JAVA` 或 `--dsb-java` 指定 Java 可执行文件。

```sh
mcfpp test --list
mcfpp test --dsb-jar /path/to/datapack-sandbox-cli.jar
mcfpp test --tests 'hello:cap*'
```

第一条只发现用例。第二条应有两项通过、一项跳过。第三条假定工程命名空间是 `hello`，已配置 `DSB_JAR`。`--tests` 按 `命名空间:函数名` 和通配符 `*` 筛选，只跑 MCFPP 用例。启用 MNI 时，不带筛选的 `test` 先执行 JVM 测试。

- `assertEquals(expected, actual, message)` 支持 `int`、`bool` 和 `string`。`assertNotEquals` 比较整数。另有 `assertTrue`、`assertFalse`、`fail`。消息均可省略。
- 把预期的 `20` 改成 `19` 可观察失败。断言失败会累计，命令执行错误可能提前结束用例。在 `build/tests/mcfpp/` 查看 `discovery.json`、`results.json`、`TEST-mcfpp.xml` 及 `cases/` 下各例的清单和日志。

## 指定起始位置和时间

默认玩家 `MCFPPTest` 位于 `[0, 64, 0]`。把以下内容另存为 `src/test/mcfpp/scene_test.mcfpp`。`const` 对象可供多个测试复用。

```mcfpp
import mcfpp.test:*

const scene = {
    dayTime: 6000,
    players: [{ name: "MCFPPTest", position: [8, 65, 4], yaw: 90, pitch: 15 }]
}

@Test(scene)
func arena() {
    /say arena-ready
    assertTrue(capped(32) == 20)
}
```

场景在 load 前应用。也可在对象中加入 `fixture: "fixtures/arena.json"`，从工程根目录读取 DSB 世界配置，先加载外部文件，再应用内联字段。外部 JSON 内的路径相对于该文件。支持 `blocks` 和玩家的 `dimension`、`gameMode` 等配置。用 **Run (Render)** 从测试玩家的起始视角预览。参见[调试与预览](./debugging)。
