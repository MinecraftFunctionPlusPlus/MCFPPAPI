# 11 · 沿着符号跨文件导航

`Task` 来自 `models/task.mcfpp`，`reward` 来自 `services/rewards.mcfpp`。`typealias Task as Mission` 给同一类型起一个本地名字。`reward` 调用 `Task.total()` 后把积分翻倍。

```mcfpp
import showcase.editor.models:Task
import showcase.editor.services:*

typealias Task as Mission

/// 在 Mission 上执行跳转定义、重命名、悬停、参数提示和 Find Usages。
@Run
func main() {
    var mission: Mission = {name: "探索遗迹", points: 15}
    var result = reward(mission)
    print(Text.of(mission.name).color("gold") + Text.of(result))
}
```

## 从调用找到定义

`mission` 使用的是 `Task` 的别名，所以它可以直接作为 `reward` 的参数。`crossFileResolution` 中的任务有 `15` 点基础积分，`reward` 翻倍后得到 `30`。

在 IDEA 中，从 `reward(mission)` 跳转到声明可以读到函数的 `@param` 和 `@return` 说明。**Find Usages** 列出其他文件里使用 `Task` 的位置。对 `reward` 使用 **Rename** 时，预览会列出随函数名一起变化的引用。

游戏入口为 `/function showcase.editor:main`。

[完整源码](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/11-editor-tour/src/main/mcfpp/main.mcfpp) · [测试](https://github.com/MinecraftFunctionPlusPlus/MCFPP_Example/blob/8f39d3921157404c642f1613fa40811f35213761/11-editor-tour/src/test/mcfpp/editor_test.mcfpp)
