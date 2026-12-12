# Troubleshooting

## The editor and terminal disagree

Run these commands from the directory containing your `hello` project. The explicit `--project` path selects the same project regardless of any surrounding configuration.

```sh
java -version
mcfpp --version
mcfpp --project ./hello build
```

The guide uses JDK 25 and `MCFPP 0.2.0 (toolchain java25-v1)`. Compare `PATH`, `MCFPP_JAVA_HOME`, the external CLI in **Settings → Tools → MCFPP** in IDEA, and the game version in `mcfpp.toml`. Fix the first source error reported in the console and rebuild.

## A function is missing after a successful build

1. Test the `@Run func main()` entry from [Your first datapack](./01create-project). A plain function named `main` may be omitted. Check that `noDatapack` is off.
2. Run `mcfpp build --dump-ir`. Look for the entry in the [link report](./04build-and-ir) at `build/ir/03-linked.ir` and in `build/hello/data/hello/function/`. The output directory uses `name`. The ID prefix uses the namespace.
3. Check for `datapacks/hello/pack.mcmeta` in the world. Update the installed copy. Run `/reload`, `/datapack list enabled` and `/function hello:main`.
4. For advancement rewards and external packs, verify both sides of the [`entrypoints` mapping](./06vanilla-resources) and call the public ID.

## Output is blank, zero or stale {#run-info}

Call the entry as the same player. Check the objective and the target, especially what `@s` refers to in a delayed task. Use [`tryRead`](../minecraft/projections) to distinguish a score of `0` from a failed read.

In Datapack Sandbox runs of several examples with 0.2.0 targeting 26.3, builds with `--run-info` showed blank output, unexpected zeros and division by zero during quaternion interpolation. Run `mcfpp build` and reload the resulting pack to compare. The guard, nullable and vector examples produced the documented results both with a regular build and with `mcfpp build -O0`.

## Conflicting or stale resources

For a duplicate path or missing reference, compare the reported sources. Check the directory `data/<namespace>/function`, the namespace and the JSON references. A failed build can leave the last successful output in place. For an intentional replacement, specify the exact path using the [resource override rules](./06vanilla-resources).

## Dependencies, offline builds and MNI

- Run `mcfpp install` after editing `mcfpp-packages.json`. Use `mcfpp update` to upgrade within the permitted ranges. Populate the cache online, then check it and the lockfile with `mcfpp --locked --offline build`. MNI also needs the Gradle distribution and JVM dependencies locally.
- For `KotlinReflectionNotSupportedError`, check which CLI the editor selects and that its full distribution matches the plugin. To read the implementation, sync the MNI project and use **External Libraries** to browse the bundled sources or attach the matching `*-sources.jar`.
- If a native function fails to bind, compare the [`@MNIFunction`](/en/api/annotation/mnifunction) type list, static method, `NativeCallContext` parameter and explicit MCFPP declaration.
