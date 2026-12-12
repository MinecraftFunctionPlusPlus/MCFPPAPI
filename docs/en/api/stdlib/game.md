# Scoreboards, teams, and game time

These examples import `mcfpp.minecraft:*`. Add one example at a time to your project. Build for Minecraft 26.3 and call the corresponding function in the game.

## Display a score in the sidebar

```mcfpp api=mcfpp-lang,mcfpp-stdlib
import mcfpp.minecraft:*

@Run
func main() {
    Scoreboard.addObjective("demo_points")
    Scoreboard.setDisplay("sidebar", "demo_points")
    scoreRef("#total", "demo_points").set(25)
}

func cleanup() {
    Scoreboard.removeObjective("demo_points")
}
```

`addObjective` creates an objective. With just a name, it uses the `dummy` criterion so the project can set scores. `setDisplay` shows the objective in the sidebar. `scoreRef` finds the score for `#total`, and `set` writes `25`. Use `clearDisplay("sidebar")` to clear the sidebar. Use `removeObjective` to remove the objective and its scores.

See [Read scores, NBT, and command results](../../quickstart/minecraft/read-results) for reading scores and handling missing data.

## Add players to a team

```mcfpp api=mcfpp-lang,mcfpp-stdlib
import mcfpp.minecraft:*
import mcfpp.lang:*

@Run
func main() {
    var builders = Team("builders", Text.of("Builders"))
    builders.register()
    @a.joinTeam(builders)
}
```

`Team` stores the team's ID and display name. `register()` creates the team in the world. `joinTeam` adds online players to it. Use `@a.leaveTeam()` to remove online players from their teams. Use `builders.clear()` to remove all members and `builders.unregister()` to remove the team.

These operations run Minecraft commands. Read `success` on the result to check whether the operation succeeded.

## Schedule a message and roll a die

```mcfpp api=mcfpp-lang,mcfpp-stdlib
import mcfpp.minecraft:*

@Run
func main() {
    var delay = Time.second(2) as int
    schedule(delay) {
        print("Ready")
    }
    print(Random.rand(1..6))
}
```

`Time.second(2)` gives `40` game ticks. `schedule` prints `Ready` after 40 ticks. `Random.rand(1..6)` returns an integer from `1` through `6` immediately. Use `Random.roll(1..6)` to also announce the result in chat. These `Random` methods require Minecraft 1.20.2 or later.
