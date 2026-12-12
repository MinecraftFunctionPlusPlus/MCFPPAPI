# Your first datapack

Build a datapack named `hello` and run `/function hello:main` to display a chat message. Create the project once with the CLI or an editor, then open its entry point.

## Install the CLI and create a project

Install JDK 25 and download [MCFPP 0.2.0](https://github.com/MinecraftFunctionPlusPlus/MCFPP/releases/tag/v0.2.0). Choose `mcfpp-0.2.0.zip` on Windows or `mcfpp-0.2.0.tar.xz` on Linux and macOS. Extract the entire archive, keeping `bin` next to `lib`. Set `JAVA_HOME` to your JDK directory, add both `bin` directories to `PATH` and reopen the terminal.

```sh
java -version
mcfpp --version
mcfpp init hello
cd hello
mcfpp build
```

The second command should print `MCFPP 0.2.0 (toolchain java25-v1)`. If you downloaded the standalone JAR, replace `mcfpp` with `java --sun-misc-unsafe-memory-access=allow -jar /path/to/MCFPP-0.2.0.jar`. New projects target Minecraft Java 26.3. For another version, first [set the target in `mcfpp.toml`](../minecraft-versions).

## Create a project in an editor

**IntelliJ IDEA**　Install the [MCFPP plugin](https://github.com/Alumopper/mcfpp-language-support/releases/tag/v0.7.0). Choose **File → New → Project → MCFPP**, enter `hello`, pick a folder and select JDK 25. After synchronization, choose **MCFPP → Build**. For Kotlin extensions choose [MCFPP MNI](../11mni/01mni-framework).


**VS Code**　Install the [MCFPP extension](https://marketplace.visualstudio.com/items?itemName=MangoFanFanw.mcfpp) and run **MCFPP: New Project** from the Command Palette. After synchronization, choose **Build** in **MCFPP Projects → Tasks**. For an existing project, open the folder containing `mcfpp.toml`.


## Read the generated entry point

Open `src/main/mcfpp/main.mcfpp`.

```mcfpp
@Run
func main() {
    print("Hello MCFPP!")
}
```

`@Run` marks an entry point you can call manually. `func` declares the function and the empty parentheses mean it takes no arguments. `print` sends the message to chat. Hover over the function name here to read its API card. Use [`@Load`](../02base/04top-statements) for code that runs when the pack loads.

| Path | What goes here |
| --- | --- |
| `mcfpp.toml` | Target, default namespace and directories |
| `mcfpp-packages.json` | Library and JVM dependencies |
| `src/main/mcfpp/` | Production code |
| `src/main/resources/data/` · `assets/` | Vanilla data and client assets |
| `src/test/mcfpp/` | Tests for the sandbox |
| `.mcfpp/` · `build/` | Tool cache and build output |

## Run it in a world

1. Copy `build/hello/` into the world's `datapacks/` directory. Check that `datapacks/hello/pack.mcmeta` exists.
2. Run `/reload` and then `/function hello:main` in game. `hello` comes from the default namespace and `main` from the function name.
3. After seeing `Hello MCFPP!`, replace the body with `print(6 * 7)`. Rebuild, refresh the pack in the world and repeat step 2. Expect `42`.

You can also run the function in Datapack Sandbox from the [editor](./03idea) or inspect commands in the [REPL](./cli). If the entry is missing, check the [build output](./04build-and-ir) and [troubleshooting guide](./05troubleshooting).
