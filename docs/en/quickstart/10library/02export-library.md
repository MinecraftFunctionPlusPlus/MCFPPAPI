# Export a library and submit it for review

::: tip When to read this
To install a datapack in a world, you only need the [build output](../01project/04build-and-ir). Library coordinates, versions and review matter when other projects need to import your functions and types.
:::

Share a reward function with another project. `mcfpp build` exports functions, types and resources. `mcfpp submit --dry-run` prepares a local review package. Replace the example group and package with your own.

## Define the library and its version

Run `mcfpp init scores`, enter `scores` and use this `mcfpp.toml`.

```toml
schema = 1
name = "scores"
namespace = "example.utils"
version = "26.3"
sourcePath = "src/main/mcfpp"
targetPath = "build"
dataPath = "src/main/resources/data"
noDatapack = true

[toolchain]
version = "java25-v1"

[library]
coordinate = "io.github.example:score-utils"
version = "1.0.0"

[publish]
license = "MIT"
```

Top level `version` selects Minecraft, `library.version` identifies the release and `toolchain.version` selects the toolchain. Use the actual license. The default build emits both a datapack and a library. `noDatapack = true` skips the pack and its entry checks for a library. Use `noMcLib = true` for just a pack.

Replace `src/main/mcfpp/main.mcfpp` with this declaration.

```mcfpp
namespace example.utils

/// Add five reward points.
/// @param score Base points.
/// @return Points including the bonus.
func addBonus(score: int): int {
    return score + 5
}
```

Run `mcfpp build` and inspect `build/bin.mclib`, `build/module.json` and the module resources. Preview public declarations with `mcfpp doc`. For an incompatible library format, compare the two CLI versions and rebuild the library from source using a matching compiler.

## Inspect the review package

Commit the project to a public GitHub source repository. Use a clean working tree whose HEAD exists on the remote. The CLI reads Git `origin` by default. To select a repository explicitly, set `source-repo = "owner/repo"` under `[publish]`.

```sh
mcfpp submit --dry-run
```

Check the descriptor, library ZIP, coordinates, version and dependencies in `.mcfpp/submission/`. Add `--offline` if everything is cached. Exported local MNI bindings also produce a `-mni.jar`. Set `enabled = true` under `[mni]`, place Kotlin providers in `src/main/kotlin` and bind them explicitly. Extra Gradle runtime dependencies belong to the author’s project. Check that the packaged provider loads independently.

## Release the source and request review

Sign in with `gh` and choose one workflow. Both create or reuse the source release and verify the commit and asset digests.

- `mcfpp submit` opens or prints a prefilled Mcfpm issue form. Review and submit it in the browser.
- `mcfpp submit --create-issue` creates the review issue directly. The account needs permission to open issues in the target repository.

The default tag here is `v1.0.0`. Configure `release-tag` and `issue-repo` under `[publish.github]`. Retry identical files or increment the library version when bytes change. After approval the repository workflow checks the release files and publishes the artifacts.

## Use it in another project

After publication run `mcfpp add 'io.github.example:score-utils@^1.0.0'`. The coordinate selects the [dependency](./01import-and-use). Import the library’s source namespace in code. Build and run to print `15`.

```mcfpp
import example.utils:addBonus

@Run
func main() {
    print(addBonus(10))
}
```
