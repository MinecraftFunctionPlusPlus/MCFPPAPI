# Source tests and test worlds

::: tip World settings can wait
Tests let you check a rule such as a reward cap every time the code changes. The examples assume [function arguments and results](../04function/01define-and-call). Test world settings matter when the outcome depends on player position, time or other world state.
:::

Use a test to specify a gameplay rule. The function below caps a reward at 20 points. Its tests cover the cap, an ordinary score and zero. Put both files in the same project.

## Define the rule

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

`@Test`, `@BeforeEach` and `@AfterEach` mark ordinary top level functions with no parameters or generics and a `void` return. Each case gets a fresh Datapack Sandbox (DSB) world. After load tags, the runner executes setup functions from the same file in declaration order, the test, then teardown functions. Disabled cases still compile and appear in discovery.

## Run and diagnose

Download the [DSB CLI](https://dbs.afox.moe/workflows/installation.html) and set `DSB_JAR` to the full JAR path or pass `--dsb-jar`. DSB uses the compiler’s Java by default. Override the executable with `DSB_JAVA` or `--dsb-java`.

```sh
mcfpp test --list
mcfpp test --dsb-jar /path/to/datapack-sandbox-cli.jar
mcfpp test --tests 'hello:cap*'
```

The first command only discovers cases. Expect two passes and one skip from the second. The third assumes namespace `hello` and a configured `DSB_JAR`. `--tests` matches `namespace:function` with `*` as a wildcard and runs only MCFPP tests. An unfiltered run executes JVM tests first when MNI is enabled.

- `assertEquals(expected, actual, message)` supports `int`, `bool` and `string`. `assertNotEquals` compares integers. Use `assertTrue`, `assertFalse` and `fail` for other checks. Messages are optional.
- Change the expected `20` to `19` to see a failure. Assertion failures accumulate. Command errors can end the case early. Check `discovery.json`, `results.json`, `TEST-mcfpp.xml` and individual manifests and logs in `cases/` under `build/tests/mcfpp/`.

## Set the starting position and time

The default player `MCFPPTest` starts at `[0, 64, 0]`. Save the following as `src/test/mcfpp/scene_test.mcfpp`. Several tests can share a `const` scene.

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

The scene is applied before load. Add `fixture: "fixtures/arena.json"` to read a DSB world fixture relative to the project root. The external file loads first, followed by inline fields. Paths inside the JSON are relative to that file. Configure `blocks` or player fields such as `dimension` and `gameMode`. Use **Run (Render)** to preview from the test player’s starting view. See [debugging and previews](./debugging).
