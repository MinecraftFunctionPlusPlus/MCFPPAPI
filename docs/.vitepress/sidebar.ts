import type { DefaultTheme } from 'vitepress';

type Entry = [string, string, string | [string, string]];
type Section = { text: [string, string]; collapsed: boolean; items: Entry[] };

// Each entry contains matching Chinese and English labels and canonical paths.
const sections: Section[] = [
    { text: ["语言入门", "Getting started"], collapsed: false, items: [
        ["开发指南", "Developer guide", "quickstart/"],
        ["创建与运行数据包", "Build and run a datapack", "quickstart/01project/01create-project"],
        ["变量与类型", "Variables and types", "quickstart/02base/01variables"],
        ["表达式与运算符", "Expressions and operators", "quickstart/02base/expressions"],
        ["条件与循环", "Conditions and loops", "quickstart/02base/03logic-statements"],
        ["定义与调用函数", "Define and call functions", "quickstart/04function/01define-and-call"],
        ["原生命令与插值", "Commands and interpolation", "quickstart/02base/05original-command"],
        ["注释", "Comments", "quickstart/02base/02comments"],
    ] },
    { text: ["程序结构与数据", "Program structure and data"], collapsed: true, items: [
        ["文件结构与执行时机", "File structure and entry points", "quickstart/02base/04top-statements"],
        ["命名空间与导入", "Namespaces and imports", "quickstart/03namespace/01namespace"],
        ["列表", "Lists", ["quickstart/05nbt/02list","quickstart/08nbt/02list"]],
        ["字符串处理", "Working with strings", "quickstart/02base/strings"],
        ["数据模板与工厂", "Data templates and factories", ["quickstart/06template/01define","quickstart/09template/01define-and-instantiate"]],
        ["程序示例：奖励结算", "Example program: reward totals", "overview"],
    ] },
    { text: ["函数与回调", "Functions and callbacks"], collapsed: true, items: [
        ["参数传递", "Pass arguments", "quickstart/04function/02static-params"],
        ["扩展函数与默认参数", "Extension functions and default arguments", "quickstart/advanced/functions"],
        ["Lambda 与函数类型", "Lambdas and function types", "quickstart/04function/05lambda"],
        ["集合回调：map、filter、fold", "Collection callbacks: map, filter, fold", "quickstart/advanced/collections"],
    ] },
    { text: ["集合与 NBT", "Collections and NBT"], collapsed: true, items: [
        ["NBT", "NBT", ["quickstart/05nbt/01nbt","quickstart/08nbt/01nbt"]],
        ["字典", "Dictionaries", ["quickstart/05nbt/03dict","quickstart/08nbt/03dict"]],
        ["Map", "Maps", ["quickstart/05nbt/04map","quickstart/08nbt/04map"]],
        ["只读列表、数组与范围", "Read-only lists, arrays, and ranges", "quickstart/advanced/containers"],
    ] },
    { text: ["Minecraft 与游戏数据", "Minecraft and game data"], collapsed: true, items: [
        ["标准库命令与资源 ID", "Commands and resource IDs", "quickstart/minecraft/commands"],
        ["实体与执行上下文", "Entities and execution contexts", "quickstart/minecraft/entities"],
        ["读取分数、NBT 与命令结果", "Read scores, NBT, and command results", "quickstart/minecraft/read-results"],
        ["地址引用：ScoreRef 与 NBTRef", "Addresses: ScoreRef and NBTRef", "quickstart/02base/06references"],
        ["计分板运算与 NBT 视图", "Score operations and NBT views", "quickstart/minecraft/projections"],
        ["实体模板", "Entity templates", "quickstart/minecraft/entity-templates"],
        ["展示实体与调度", "Displays and scheduling", "quickstart/minecraft/displays"],
        ["实体任务池", "Entity task pools", "quickstart/minecraft/entity-pools"],
        ["数学函数", "Math functions", "quickstart/minecraft/math"],
        ["向量与四元数", "Vectors and quaternions", "quickstart/minecraft/vectors"],
    ] },
    { text: ["类型与模板进阶", "More on types and templates"], collapsed: true, items: [
        ["数值转换与类型视图", "Number conversion and type views", "quickstart/advanced/conversions"],
        ["可空变量、参数与字段", "Nullable values", "quickstart/advanced/nullable"],
        ["嵌套模板", "Nested templates", ["quickstart/06template/02template-nest","quickstart/09template/02template-nest"]],
        ["属性与运算符", "Properties and operators", "quickstart/advanced/members"],
        ["枚举", "Enumerations", "quickstart/advanced/enums"],
        ["可选访问与联合类型", "Optional access and union types", ["quickstart/06template/04sp-type","quickstart/09template/03sp-type"]],
        ["基础类型视图", "Views of base types", ["quickstart/06template/05type-as","quickstart/09template/04type-as"]],
        ["单例与伴随对象", "Singletons and companion objects", ["quickstart/06template/06object","quickstart/09template/05object"]],
        ["字段继承", "Field inheritance", ["quickstart/06template/07inheritance","quickstart/09template/06inheritance"]],
        ["结构类型", "Structural types", "quickstart/advanced/structural-types"],
        ["字面量与类型守卫", "Literals and type guards", "quickstart/advanced/guards"],
    ] },
    { text: ["泛型与编译期计算", "Generics and compile time evaluation"], collapsed: true, items: [
        ["泛型函数与类型参数", "Generic functions and type parameters", "quickstart/07generic/02generic_function"],
        ["泛型数据模板", "Generic data templates", "quickstart/07generic/03generic_class"],
        ["编译时参数与已知值", "Compilation parameters and known values", "quickstart/07generic/01concrete_var"],
        ["in 与 out：类型替换", "in and out: type substitution", "quickstart/advanced/variance"],
        ["内联函数", "Inline functions", "quickstart/04function/03inline-function"],
        ["编译期函数", "Compile time functions", "quickstart/04function/04compiletime-function"],
    ] },
    { text: ["工程与工具", "Projects and tools"], collapsed: true, items: [
        ["命令行与 REPL", "Command line and REPL", "quickstart/01project/cli"],
        ["IDEA 开发", "Develop in IDEA", "quickstart/01project/03idea"],
        ["常见问题", "Troubleshooting", "quickstart/01project/05troubleshooting"],
        ["Minecraft 版本", "Minecraft versions", "quickstart/minecraft-versions"],
        ["工程配置", "Project configuration", "quickstart/01project/02config-file"],
        ["原版文件、外部包与入口", "Files, packs and entry points", "quickstart/01project/06vanilla-resources"],
        ["源码测试与世界配置", "Source tests and worlds", "quickstart/01project/07source-tests"],
        ["调试与渲染预览", "Debugging and previews", "quickstart/01project/debugging"],
        ["构建、产物与 IR", "Build, output, and IR", "quickstart/01project/04build-and-ir"],
        ["函数优化与性能分析", "Function optimization and profiling", "quickstart/01project/optimization"],
        ["文档注释", "Documentation comments", ["quickstart/11doc/01doc-comment","quickstart/13doc/01doc-comment"]],
    ] },
    { text: ["依赖与库", "Dependencies and libraries"], collapsed: true, items: [
        ["添加与管理依赖", "Add and manage dependencies", ["quickstart/08library/01import-and-use","quickstart/10library/01import-and-use"]],
        ["导出库与提交审核", "Library export and review", ["quickstart/08library/02export-library","quickstart/10library/02export-library"]],
    ] },
    { text: ["Kotlin MNI 工程", "Kotlin MNI projects"], collapsed: true, items: [
        ["创建 Kotlin MNI 工程", "Create a Kotlin MNI project", ["quickstart/09mni/01mni-framework","quickstart/11mni/01mni-framework"]],
        ["参数与返回值", "Parameters and results", ["quickstart/09mni/02mni-framework-implementation","quickstart/11mni/02mni-framework-implementation"]],
        ["生成 Minecraft 命令", "Generate Minecraft commands", ["quickstart/09mni/05access","quickstart/11mni/05access"]],
        ["Gradle 与 Kotlin 测试", "Gradle and Kotlin tests", ["quickstart/10gradle/01gradle-configuration","quickstart/12gradle/01gradle-configuration"]],
    ] },
    { text: ["MNI 宏框架", "MNI macro framework"], collapsed: true, items: [
        ["宏入门与调用准备", "Macro introduction and setup", "quickstart/mni-macros/overview"],
        ["宏参数与生成变量", "Macro inputs and generated variables", "quickstart/mni-macros/parameters"],
        ["循环与回调", "Loops and callbacks", "quickstart/mni-macros/callbacks"],
        ["实体、位置与计分板", "Entities, positions, and scores", "quickstart/mni-macros/minecraft"],
        ["诊断、辅助函数与资源", "Diagnostics, helper functions, and resources", "quickstart/mni-macros/services"],
        ["模板处理器", "Template processors", "quickstart/mni-macros/declarations"],
    ] },
    { text: ["API 参考", "API reference"], collapsed: true, items: [
        ["API 导航", "API index", "api/index"],
        ["标准库参考", "Standard library reference", "api/reference/"],
        ["文本组件", "Text components", "api/stdlib/text"],
        ["计分板、队伍与游戏时间", "Scoreboards, teams, and game time", "api/stdlib/game"],
        ["Kotlin DSL", "Kotlin DSL", "api/kotlin-dsl"],
        ["@MNIFunction", "@MNIFunction", "api/annotation/mnifunction"],
        ["@MNIMacro", "@MNIMacro", "api/annotation/mnimacro"],
        ["@MNIAccessor", "@MNIAccessor", "api/annotation/mniaccessor"],
        ["@MNIMutator", "@MNIMutator", "api/annotation/mnimutator"],
        ["@MNIMember", "@MNIMember", "api/annotation/mnimember"],
        ["@InsertCommand", "@InsertCommand", "api/annotation/insertcommand"],
        ["Command", "Command", "api/class/command"],
    ] },
];

const examples: Section[] = [
    { text: ["MCFPP 示例", "MCFPP Examples"], collapsed: false, items: [
        ["示例索引", "Example index", "examples/"],
        ["01 · 范围、递归与浮点数", "01 · Ranges, recursion and floats", "examples/01-language-basics"],
        ["02 · 给坐标加上名字", "02 · Give a position a name", "examples/02-data-models"],
        ["03 · 用集合回调结算奖励", "03 · Calculate rewards with collection callbacks", "examples/03-functions-collections"],
        ["04 · 从聊天组件到计分板命令", "04 · From chat components to scoreboard commands", "examples/04-text-commands"],
        ["05 · 复制 NBT 地址", "05 · Copy an NBT address", "examples/05-score-nbt"],
        ["06 · 分别修改两个展示实体", "06 · Change one of two display entities", "examples/06-entities-context"],
        ["07 · 逐 tick 播放弹跳动画", "07 · Animate a bouncing display", "examples/07-display-animation"],
        ["08 · 让进度奖励调用 MCFPP", "08 · Call MCFPP from an advancement reward", "examples/08-vanilla-resources"],
        ["09 · 在递归调用中观察局部变量", "09 · Inspect locals during a recursive call", "examples/09-tests-debugger"],
        ["10 · 用 Kotlin 展开带回调的宏", "10 · Expand a callback macro with Kotlin", "examples/10-kotlin-mni"],
        ["11 · 沿着符号跨文件导航", "11 · Follow a symbol across files", "examples/11-editor-tour"],
    ] },
];

function navigation(locale: 'zh' | 'en', groups = sections): DefaultTheme.SidebarItem[] {
    const index = locale === 'zh' ? 0 : 1;
    return groups.map(section => ({
        text: section.text[index],
        collapsed: section.collapsed,
        items: section.items.map(([zh, en, path]) => ({
            text: index === 0 ? zh : en,
            link: `/${locale}/${Array.isArray(path) ? path[index] : path}`,
        })),
    }));
}

const zh = navigation('zh');
const en = navigation('en');

export const sidebar: DefaultTheme.Sidebar = {
    '/zh/overview': zh,
    '/en/overview': en,
    '/zh/quickstart/': zh,
    '/zh/api/': zh,
    '/zh/examples/': navigation('zh', examples),
    '/en/quickstart/': en,
    '/en/api/': en,
    '/en/examples/': navigation('en', examples),
};
