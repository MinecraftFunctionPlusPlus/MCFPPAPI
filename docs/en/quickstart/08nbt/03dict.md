---
lastUpdated: true
---

# Dictionaries

`dict<T>` maps string keys to values of one type. It stores content in an NBT compound.

```mcfpp api=mcfpp-lang,mcfpp-stdlib symbols=mcfpp.lang:print,mcfpp.lang:dict.containsKey,mcfpp.lang:dict.remove,mcfpp.lang:dict.size,mcfpp.lang:dict.merge
@Run
func main() {
    var rewards: dict<int> = {daily: 10, weekly: 50}
    rewards["bonus"] = 5

    if rewards.containsKey("daily") {
        print(rewards["daily"])
    }

    rewards.remove("weekly")
    print(rewards.size())

    rewards.merge({daily: 15, event: 30})
    print(rewards["daily"])
}
```

Literal keys are identifiers. Indices and methods receive string keys.

| Method | Purpose |
| --- | --- |
| `containsKey(key)` | Test whether a key exists |
| `remove(key)` | Remove a key and value |
| `merge(other)` | Merge another dictionary |
| `size()` | Read the number of entries |
| `isEmpty()` | Test whether the dictionary is empty |
| `clear()` | Remove all entries |

`merge` updates the dictionary. For a shared key, it uses the value from the supplied dictionary. Merging `{daily: 15, event: 30}` into `rewards` sets `daily` to `15` and adds `event`. Assign the dictionary to a new variable before merging to keep the original.

Establish that a key exists before reading it. Use [Map](./04map) to iterate over keys. Use [data templates](../09template/01define-and-instantiate) for fixed fields.
