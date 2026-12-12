---
lastUpdated: true
---

# NBT data

NBT is Minecraft's tree-shaped data format. Compounds contain named keys. Lists contain ordered elements. MCFPP infers object, list, and array types from their literals.

```mcfpp
@Run
func main() {
    var position = {x: 5, z: 8}
    var rewards = [10, 20, 30]

    print(position.x)
    print(rewards[0])
}
```

This prints `5` and `10`. Use a dot to read a field and an integer index to read a list element. Write field names directly in object literals, as in `{title: "Round one"}`. To look up a key by string, assign the object to a `dict<T>` and use `dictionary["key"]`.

Integer arrays use SNBT syntax:

```mcfpp
@Run
func main() {
    var values = [I; 1, 2, 3]
    print(values)
}
```

The compiler checks known layouts and indices. Use [`NBTRef<T>.tryRead`](../02base/06references) to handle data presence in external storage, entities, or blocks.

Use [data templates](../09template/01define-and-instantiate) for fixed fields. Use [lists](./02list) or [dictionaries](./03dict) for fixed element types.

## Merge two NBT compounds

`merge` returns a merged copy. The right value takes precedence when keys match. When both sides contain a compound at a key, `merge` combines its fields.

```mcfpp api=mcfpp-lang,mcfpp-stdlib symbols=mcfpp.lang:nbt.merge,mcfpp.lang:print
@Run
func main() {
    var base: nbt = {pos: {x: 5, z: 8}}
    var changes: nbt = {pos: {z: 12}}
    var merged = base.merge(changes)
    print(merged)
}
```

In `merged`, `x` is `5` and `z` is `12`. In `base`, `z` remains `8`. [`dict.merge`](./03dict) updates the dictionary you call it on.
