---
lastUpdated: true
---

# Data templates

A reward often has both a label and an amount. Keeping them in one record lets a function accept a whole reward at once. The `data` keyword defines a type for the record and describes its **fields**.

## Fields and values

```mcfpp
data Reward {
    var amount: int
    var label: string
}
```

`Reward` names the type. Its fields are `amount`, which holds an integer, and `label`, which holds a string. The declaration describes the shape of a reward. Each reward needs its own values.

For example, `var reward: Reward = { amount: 10, label: "Daily reward" }` creates one reward. Reading `reward.amount` gives `10` and `reward.label` gives `"Daily reward"`. The compiler checks the field names and types.

## Factories and instance methods

When several places create rewards, a function called `new` can assemble their fields. A function that creates and returns a new value is called a **factory**. The following complete definition also adds a method, `show`, for displaying a reward.

```mcfpp
data Reward {
    var amount: int
    var label: string

    new(amount: int, label: string) {
        return { amount, label }
    }

    func show() {
        print(this.label)
        print(this.amount)
    }
}

@Run
func main() {
    var reward = Reward.new(10, "Daily reward")
    reward.amount += 5
    reward.show()
}
```

`Reward.new(10, "Daily reward")` and `Reward(10, "Daily reward")` call the same factory. The return value `{ amount, label }` reads the two parameters of the same names. Every successful path through `new` must supply all required fields.

When `reward.show()` runs, `this` refers to that reward. Its `amount` has increased by `5`, so the method prints `Daily reward` followed by `15`.

::: details Migrating an older constructor
For an ordinary data template that previously assigned fields to `this` in a `constructor`, return those fields together from `new`. Instance methods still access the current object through `this`.
:::

## Copy an object value

Data templates use value semantics. This changes the copy:

```mcfpp
data Reward {
    var amount: int = 10
}

@Run
func main() {
    var original = Reward()
    var copy = original
    copy.amount = 20
    print(original.amount)
    print(copy.amount)
}
```

The field defaults form a complete `Reward`, so the compiler supplies a zero-argument factory, `Reward()`. This example prints `10` and `20`.

Continue with [nested templates](./02template-nest), [singleton objects](./05object), and [inheritance](./06inheritance). Use [generic templates](../07generic/03generic_class) for configurable field types.
