# Build and run a datapack

An MCFPP project contains source code, configuration and build output. In a project named `hello`, three paths account for most of the work.

| Path | Purpose |
| --- | --- |
| `src/main/mcfpp/main.mcfpp` | The initial source file |
| `mcfpp.toml` | Settings such as the project name and Minecraft version |
| `build/hello/` | The generated datapack to install in a world |

## Installation and build

MCFPP 0.2.0 uses JDK 25. You can create a project from the command line or an editor.

### Command line

[Download MCFPP 0.2.0](https://github.com/MinecraftFunctionPlusPlus/MCFPP/releases/tag/v0.2.0). Choose `mcfpp-0.2.0.zip` on Windows or `mcfpp-0.2.0.tar.xz` on Linux and macOS. Extract the archive with `bin` and `lib` side by side.

Set `JAVA_HOME` to the JDK directory and add both the JDK and MCFPP `bin` directories to `PATH`. Reopen the terminal to check the installation.

```sh
java -version
mcfpp --version
```

With Java 25 and `MCFPP 0.2.0 (toolchain java25-v1)` available, these commands create the project, enter its directory and build the pack.

```sh
mcfpp init hello
cd hello
mcfpp build
```

`mcfpp init` creates the project once. For later changes, run `mcfpp build` in the project directory.

::: details Using a standalone JAR

Replace the initial `mcfpp` in each command with `java --sun-misc-unsafe-memory-access=allow -jar /path/to/MCFPP-0.2.0.jar`, using the path to your file.

:::

::: details Creating a project in IntelliJ IDEA

Install the [MCFPP plugin](https://github.com/Alumopper/mcfpp-language-support/releases/tag/v0.7.0). Choose **MCFPP** in **File → New → Project**, enter `hello`, choose a location and select JDK 25. After synchronization, choose **MCFPP → Build**. The `MCFPP MNI` option is for [Kotlin extensions](../11mni/01mni-framework).


:::

::: details Creating a project in VS Code

Install the [MCFPP extension](https://marketplace.visualstudio.com/items?itemName=MangoFanFanw.mcfpp) and run **MCFPP: New Project** in the Command Palette. After synchronization, choose **Build** in **MCFPP Projects → Tasks**. For an existing project, open the folder containing `mcfpp.toml`.


:::

## The entry point in the source

A new project includes this definition in `main.mcfpp`.

```mcfpp
@Run
func main() {
    print("Hello MCFPP!")
}
```

`func main()` defines a function named `main`. The empty parentheses mean that callers supply no arguments. In its body, `print` sends the quoted text to chat.

`@Run` makes the entry available through `/function`. The initial file and function share the name `main` by convention. [`@Load`](../02base/04top-statements) marks a function to run when the pack loads.

## Running in a world

The default target is Minecraft Java 26.3. For another game version, [set the target](../minecraft-versions) before rebuilding.

Copy the entire `build/hello/` directory into the world's `datapacks/` folder. The pack metadata should now be at `datapacks/hello/pack.mcmeta`.

```text
/reload
/function hello:main
```

The first game command reloads the datapacks. The second calls `main` in the project's default [namespace](../03namespace/01namespace), `hello`. Chat displays `Hello MCFPP!`.

**If chat still shows an old message**, the world may still have the previous copy of the pack. After rebuilding, update that copy and run `/reload`. For missing functions, see [troubleshooting](./05troubleshooting).

::: details Other project files

| Path | Purpose |
| --- | --- |
| `mcfpp-packages.json` | MCFPP libraries and JVM dependencies |
| `src/main/resources/data/` · `src/main/resources/assets/` | Vanilla data and client assets |
| `src/test/mcfpp/` | Tests that run in the sandbox |
| `.mcfpp/` | Tool cache |

:::

The [editor](./03idea) can also run functions in Datapack Sandbox. See [Command line and REPL](./cli) for inspecting the generated commands.
