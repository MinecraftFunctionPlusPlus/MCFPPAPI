# Vanilla files, external packs and entry points

::: tip When to read this
A project containing only `.mcfpp` files can use [ordinary entry points](../02base/04top-statements). Return here to call a function from an advancement or include an existing resource pack.
:::

An MCFPP project can include `.mcfpp`, handwritten `.mcfunction`, advancements and client resources. Start with a new project named `demo`. Granting an advancement will call MCFPP, which in turn calls a handwritten function.

## Call MCFPP from an advancement

Append this mapping to `mcfpp.toml`. The left side is the vanilla resource ID. The right side is the source declaration with its original capitalization.

```toml
[entrypoints]
"demo:on_use" = "demo:handleUse"
```

Replace `src/main/mcfpp/main.mcfpp` with this code.

```mcfpp
@Run
func handleUse() {
    print("Received")
    /function demo:effects
    /advancement revoke @s only demo:use_wand
}
```

Create `src/main/resources/data/demo/function/effects.mcfunction`. Commands in a vanilla function start with the command name.

```mcfunction
say Spark
```

Create `src/main/resources/data/demo/advancement/use_wand.json`. The `impossible` trigger lets you choose exactly when to grant it.

```json
{
  "criteria": { "manual": { "trigger": "minecraft:impossible" } },
  "rewards": { "function": "demo:on_use" }
}
```

Run `mcfpp build`, install `build/demo` and run `/reload` and `/advancement grant @s only demo:use_wand` in game. Expect `Received` followed by `Spark`. Revoking the advancement allows another grant. For an item trigger, see [example 08](../../examples/08-vanilla-resources).

Export a unique public top level function with an entry annotation, no parameters and a `void` return. Use `@Run` for manual calls. The public ID must differ from the generated `demo:handle_use`. The wrapper manages the call frame and keeps the vanilla executor and position. Tags, advancements and handwritten functions can all use this public ID.

## Import a directory or ZIP

Each pack needs `pack.mcmeta` at its root. Append a separate block to `mcfpp.toml` for each pack you have.

```toml
[[packs]]
id = "effects"
kind = "datapack"
path = "packs/effects"

[[packs]]
id = "models"
kind = "resourcepack"
path = "packs/models.zip"

[[packs]]
id = "world"
kind = "datapack"
path = "packs/world.zip"
bundle = false
```

- Give each pack a unique `id` starting with a lowercase letter or digit. Subsequent characters may also include `_` and `-`. Paths start at the project root. Resource IDs come from the contents. Call `data/effects/function/spark.mcfunction` with `/function effects:spark`.
- The compiler selects active overlays for the target version. By default it bundles dependencies. The main `pack.mcmeta` loads `mcfpp_dep_<id>/data/` or `mcfpp_dep_<id>/assets/`.
- `bundle = false` keeps resource checking and editor navigation. Install that pack separately at runtime. Use this for packs relying on `filter.block` or `features.enabled`.
- Assets from `src/main/resources/assets/<namespace>/` or bundled dependencies produce `build/demo-resources`. Enable it under client `resourcepacks`. Removing all assets removes the old resource pack on the next successful build.

Development builds accept `optimize = true` on bundled datapacks. For functions called manually from chat, see [entry roots and vanilla function optimization](./optimization).

## Specify the resource kind of a string

```mcfpp
func showBlock(@Resource("block") id: string) {
    print(id)
}

@Run
func main() {
    showBlock("minecraft:stone")
    showBlock("#minecraft:logs")
}
```

Use `@Resource` on ordinary `string` parameters. Other kinds include `effect`, `dimension`, `loot_table` and `function`. The default namespace is `minecraft`. A leading `#` selects a tag. IDEA and LSP provide contextual completion and navigation. Missing known arguments produce warnings. You can also pass runtime strings. Vanilla catalogs cover 1.21.8, 26.1, 26.2 and 26.3.

## Resolve conflicts and missing references

Ordinary path conflicts identify their sources. To override a path with project data, put `resourceOverrides = ["demo/function/example.mcfunction"]` before the first TOML table. Public entries cannot be overridden. Function tags merge and deduplicate while retaining initialization and tick entries. Dependency tags merge in declaration order. `replace` clears earlier dependency entries. Main pack entries run first.

Invalid JSON, missing recognized static references in project namespaces and file conflicts stop publication and preserve the last successful packs. Check both the resource kind and namespace. Advancement rewards look up functions, while model parents look up models. Check dynamic IDs and optional tag members in game.
