# 运行、断点调试与渲染预览

用 [IDEA 插件](./03idea) 打开包含 `mcfpp.toml` 的目录。**Settings → Tools → MCFPP** 中选择 JDK 25。插件附带 Datapack Sandbox（DSB），可以在本地新世界中执行生成的函数。

## 跟踪一次递归调用

```mcfpp
func total(n: int): int {
    if n <= 0 { return 0 }
    var rest = total(n - 1)
    return n + rest
}

@Run
func main() {
    external count: int = 3
    print(total(count))
}
```

1. 保存到 `src/main/mcfpp/main.mcfpp`。在 `var rest` 所在行设置断点，从 `main` 左侧的运行图标选择 **Debug**。
2. 第一次停下时查看 `n`，应为 `3`。选择 **Step Into** 进入下一次调用。在调用栈中切换两层 `total`，观察各自的 `n`。
3. 在 `return n + rest` 设置断点并继续。最内层先计算 `1 + 0`，随后是 `2 + 1`、`3 + 3`。继续运行，最终输出 `6`。

每次启动都会创建新世界，断点在加载初始化前安装。灰色断点通常表示该行没有可暂停的运行时指令，尝试移到实际执行的语句上。修改源码后重新启动以更新映射。[示例 09](../../examples/09-tests-debugger) 还可以观察列表与对象字段。

## 按要观察的结果选择任务

| 任务 | 终端命令 | 结果 |
| --- | --- | --- |
| Run | `mcfpp build --run-info` | 普通包与 `build/mcfpp.run.json` |
| Debug | `mcfpp build --debug-info` | 调试包与 `build/debug/mcfpp.debug.json` |
| Run (Render) | `mcfpp build --render-info` | 优化包与 `build/preview/mcfpp.render.json` |
| Test | `mcfpp test` | [逐例结果与日志](./07source-tests) |

上表的 `build` 命令准备产物。调试客户端通过 `mcfpp debug --stdio` 交换 DAP 消息，按映射把暂停位置、局部变量和调用帧对应到源文件。测试入口可以用 `mcfpp test --debug-info` 或 `mcfpp test --render-info` 编译。

## 预览展示实体

打开[示例 07](../../examples/07-display-animation)，在入口处选择 **Run (Render)**。普通入口初始暂停，选择 **Play** 推进游戏刻。看不到材质时，在插件设置中配置 Minecraft 客户端 JAR、assets 和附加资源包。未配置时沙盒使用替代模型。预览测试时会自动播放，正式断言和收尾结果以测试树为准。
