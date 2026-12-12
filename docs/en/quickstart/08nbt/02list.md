---
lastUpdated: true
---

# Lists

A list stores values of one type in order. For example, `list<int>` can hold the point values of several rewards. The `int` inside the angle brackets is the type of each element.

Square brackets select an element by its position, called an **index**. Indices start at `0`, so the first value in `[10, 20]` is `10` at index `0`.

## How adding and removing elements affects indices

The length and positions in a list can change. The method `add` appends a value and `removeAt` removes the value at a given index.

```mcfpp api=mcfpp-lang,mcfpp-stdlib symbols=mcfpp.lang:print,mcfpp.lang:list.add,mcfpp.lang:list.removeAt,mcfpp.lang:list.size,mcfpp.lang:list.indexOf
@Run
func main() {
    var rewards: list<int> = [10, 20]
    rewards.add(30)
    rewards.removeAt(0)

    print(rewards[0])
    print(rewards.size())
    print(rewards.indexOf(30))
    print(rewards.indexOf(99))

    for (reward: rewards) {
        print(reward)
    }
}
```

The list starts as `[10, 20]`. Appending `30` produces `[10, 20, 30]`. Removing `10` at index `0` shifts the other elements forward, leaving `[20, 30]`.

The first two calls print the first element, `20`, and the length, `2`. The next two look up positions. The index of `30` is `1`. The value `99` is absent, so the lookup returns `-1`. Finally, the loop prints `20` and `30` in order.

For a repeated value, `indexOf` finds the first match and `lastIndexOf` finds the last. Both return `-1` if there is no match.

## Common methods

| Method | Purpose |
| --- | --- |
| `add(value)` | Append an element |
| `prepend(value)` | Insert at the start |
| `addAll(values)` | Append several elements |
| `insert(index, value)` | Insert at an index |
| `removeAt(index)` | Remove an indexed element |
| `remove(value)` | Remove a matching value |
| `contains(value)` | Test for a value |
| `indexOf(value)` | Find an index |
| `size()` | Read the element count |
| `isEmpty()` | Test whether the list is empty |
| `clear()` | Remove all elements |

List assignment copies the value. Changes to a copy leave the original content intact. Use [address references](../02base/06references) to update persistent game data.
