// The compiler binds these calls directly, outside ordinary library declarations.
const sourceRoot = 'src/main/kotlin/top/mcfpp/'
const collections = sourceRoot + 'analysis/lambda/LambdaCollections.kt'
const contexts = sourceRoot + 'core/lang/context/ContextCallbacks.kt'

function operations(source, namespace, owner, rows) {
  return rows.map(([signature, zh, en]) => {
    const name = signature.slice(0, signature.indexOf('('))
    return { id: `intrinsic:${namespace}:${owner ?? ''}:${signature}`, namespace, owner, name, kind: 'intrinsic',
      signature: `func ${signature}`, access: 'public', zh, en, source: { file: source } }
  })
}

const list = [
  ['map(transform: (E) -> R): list<R>', '转换每个元素，按原顺序收集结果。', 'Transforms every element and collects the results in order.'],
  ['mapIndexed(transform: (int, E) -> R): list<R>', '转换每个元素，并把从 0 开始的索引传给回调。', 'Transforms every element with its zero-based index.'],
  ['flatMap(transform: (E) -> list<R>): list<R>', '把每个元素转换为一个列表，再按顺序连接这些列表。回调也可返回只读列表。', 'Transforms each element into a list and concatenates those lists. The callback can also return a read-only list.'],
  ['filter(predicate: (E) -> bool): list<E>', '保留条件为真的元素，顺序不变。', 'Keeps elements that satisfy the predicate in their original order.'],
  ['filterNot(predicate: (E) -> bool): list<E>', '保留条件为假的元素，顺序不变。', 'Keeps elements that do not satisfy the predicate in their original order.'],
  ['fold(initial: R, combine: (R, E) -> R): R', '从初值开始，把当前结果和下一个元素传给回调。空列表返回初值。', 'Starts with the initial value and combines the current result with each element. An empty list returns the initial value.'],
  ['forEach(action: (E) -> void): void', '按顺序对每个元素执行操作。也可写成 `foreach`。', 'Runs the action for each element in order. You can also spell it `foreach`.'],
  ['foreach(action: (E) -> void): void', '同 `forEach`，按顺序对每个元素执行操作。', 'Runs the action for each element in order, like `forEach`.'],
  ['forEachIndexed(action: (int, E) -> void): void', '按顺序执行操作，并把从 0 开始的索引传给回调。', 'Runs the action for each element with its zero-based index.'],
  ['onEach(action: (E) -> void): Self', '按顺序执行操作，然后返回原列表的值和类型。', 'Runs the action in order, then returns the input list with its original type.'],
  ['any(): bool', '列表至少有一个元素时返回 `true`。', 'Returns `true` if the list contains at least one element.'],
  ['any(predicate: (E) -> bool): bool', '找到第一个满足条件的元素后返回 `true`。', 'Returns `true` as soon as an element satisfies the predicate.'],
  ['all(predicate: (E) -> bool): bool', '所有元素都满足条件时返回 `true`。空列表也返回 `true`。', 'Returns `true` if every element satisfies the predicate, including for an empty list.'],
  ['none(): bool', '列表为空时返回 `true`。', 'Returns `true` if the list is empty.'],
  ['none(predicate: (E) -> bool): bool', '没有元素满足条件时返回 `true`。', 'Returns `true` if no element satisfies the predicate.'],
  ['count(): int', '返回列表的元素数量。', 'Returns the number of elements.'],
  ['count(predicate: (E) -> bool): int', '统计满足条件的元素。', 'Counts the elements that satisfy the predicate.'],
  ['indexOfFirst(predicate: (E) -> bool): int', '返回第一个满足条件的元素的索引。找不到时返回 `-1`。', 'Returns the zero-based index of the first match, or `-1` if there is none.'],
  ['indexOfLast(predicate: (E) -> bool): int', '返回最后一个满足条件的元素的索引。找不到时返回 `-1`。', 'Returns the zero-based index of the last match, or `-1` if there is none.'],
  ['firstOrElse(fallback: () -> E): E', '返回第一个元素。列表为空时调用备用函数。', 'Returns the first element, or calls the fallback if the list is empty.'],
  ['firstOrElse(predicate: (E) -> bool, fallback: () -> E): E', '返回第一个满足条件的元素。找不到时调用备用函数。', 'Returns the first match, or calls the fallback if none matches.'],
  ['lastOrElse(fallback: () -> E): E', '返回最后一个元素。列表为空时调用备用函数。', 'Returns the last element, or calls the fallback if the list is empty.'],
  ['getOrElse(index: int, fallback: () -> E): E', '读取指定索引。索引小于 0 或超出列表长度时调用备用函数。', 'Reads the zero-based index, or calls the fallback if the index is out of range.'],
  ['tryFirst(predicate: (E) -> bool, action: (E) -> void): bool', '找到第一个符合条件的元素后执行操作，并返回 `true`。找不到时返回 `false`。', 'Runs the action on the first match and returns `true`. Returns `false` if none matches.'],
  ['sum(): E', '把列表里的数相加。列表元素须为 `int` 或 `float`，空列表返回零。', 'Adds the elements of an integer or floating-point list. An empty list returns zero.'],
  ['sumOf(transform: (E) -> R): R', '把回调返回的数相加。回调须返回 `int` 或 `float`。', 'Adds the numbers returned by the callback. The callback must return `int` or `float`.'],
  ['takeWhile(predicate: (E) -> bool): list<E>', '从开头收集元素，遇到第一个不满足条件的元素就停止。', 'Collects elements from the start until the first element fails the predicate.'],
  ['dropWhile(predicate: (E) -> bool): list<E>', '跳过开头连续满足条件的元素，返回剩余部分。', 'Skips the initial run of elements that satisfy the predicate and returns the rest.'],
  ['take(count: int): list<E>', '返回前 `count` 个元素。数量超出长度时返回列表副本。', 'Returns the first `count` elements, or a copy of the whole list if the count exceeds its length.'],
  ['drop(count: int): list<E>', '跳过前 `count` 个元素并返回剩余部分。', 'Skips the first `count` elements and returns the rest.'],
  ['slice(start: int, end: int): list<E>', '返回从 `start` 开始、到 `end` 之前的元素。', 'Returns elements with indices from `start` inclusive to `end` exclusive.'],
  ['reversed(): list<E>', '返回顺序反转的新列表。', 'Returns a new list in reverse order.'],
  ['distinct(): list<E>', '去掉重复元素，保留每个值第一次出现的位置顺序。', 'Removes duplicates and keeps first appearances in order.'],
  ['toList(): list<E>', '把元素复制到可修改的列表。', 'Copies the elements into a mutable list.'],
  ['toImmutableList(): ImmutableList<E>', '把元素复制到只读列表。', 'Copies the elements into a read-only list.'],
]
const scoped = [
  ['let(transform: (T) -> R): R', '把当前值交给回调，返回回调结果。', 'Passes the receiver to the callback and returns the callback result.'],
  ['also(action: (T) -> void): T', '把当前值交给回调，然后返回当前值。', 'Passes the receiver to the action, then returns the receiver value.'],
]
const numeric = [
  ['coerceIn(lower: T, upper: T): T', '把数值限制在包含两端的区间内。', 'Limits the value to the inclusive interval.'],
  ['coerceAtLeast(lower: T): T', '返回当前值与下限中的较大值。', 'Returns the greater of the receiver and the lower bound.'],
  ['coerceAtMost(upper: T): T', '返回当前值与上限中的较小值。', 'Returns the lesser of the receiver and the upper bound.'],
]
const entityContexts = [
  ['withPosCtx(action: (ExecutionContext) -> void): void', '在每个目标的位置执行回调。使用目标的位置、朝向和维度，保留执行者。', 'Runs at each target with its position, rotation, and dimension. Keeps the executor.'],
  ['withEntityCtx(action: (EntityExecutionContext) -> void): void', '以每个目标为执行者运行回调，沿用调用处的位置、朝向和维度。', 'Runs once as each target and keeps the caller’s position, rotation, and dimension.'],
  ['forEach(action: (EntityExecutionContext) -> void): void', '以每个匹配的实体为执行者调用回调。效果同 `withEntityCtx`。', 'Runs as each matching entity, like `withEntityCtx`.'],
  ['forEachAt(action: (EntityExecutionContext) -> void): void', '到每个目标的位置，并以该目标为执行者运行回调。', 'Runs as and at each matching entity.'],
  ['withPositionedCtx(action: (ExecutionContext) -> void): void', '把执行位置移到目标的坐标。沿用当前朝向和维度。', 'Moves to the target coordinates and keeps the current rotation and dimension.'],
  ['withRotationCtx(action: (ExecutionContext) -> void): void', '用目标的朝向运行回调。', 'Runs the callback with the target’s rotation.'],
  ['withFacingCtx(anchor: Anchor, action: (ExecutionContext) -> void): void', '使用朝向目标脚部或眼部的旋转。', 'Runs the callback facing the feet or eyes of the target.'],
]
const globalContexts = [
  ['withPosCtx(position: (pos3 | ContextPosition), action: (ExecutionContext) -> void): void', '在坐标或保存的位置上下文中执行回调。`ContextPosition` 还带有维度。', 'Runs the callback at coordinates or at a saved position. A `ContextPosition` also carries the dimension.'],
  ['withRotationCtx(rotation: (Rotation | ContextRotation), action: (ExecutionContext) -> void): void', '使用指定的旋转运行回调。', 'Runs the callback with the supplied rotation.'],
  ['withFacingCtx(position: pos3, action: (ExecutionContext) -> void): void', '朝向给定坐标运行回调。', 'Runs the callback facing the specified coordinates.'],
  ['withDimensionCtx(dimension: (Dimension | ContextDimension), action: (ExecutionContext) -> void): void', '切换到指定维度，并按 Minecraft 的维度规则换算位置。', 'Runs in the supplied dimension. Minecraft applies its dimension coordinate scaling.'],
  ['withAlignedCtx(axes: Axes, action: (ExecutionContext) -> void): void', '把指定坐标轴向下取整，再执行回调。', 'Rounds the selected coordinate axes down before running the callback.'],
  ['withAnchorCtx(anchor: (Anchor | ContextAnchor), action: (ExecutionContext) -> void): void', '将局部坐标的锚点切换到脚部或眼部。', 'Sets the feet or eyes as the anchor for local coordinates.'],
  ['withHeightmapCtx(heightmap: Heightmap, action: (ExecutionContext) -> void): void', '按高度图调整垂直坐标后执行回调。', 'Sets the vertical coordinate from a heightmap before running the callback.'],
  ['withSummonedCtx(type: EntityType, action: (EntityExecutionContext) -> void): void', '生成指定种类的实体，并以新实体为执行者运行回调。', 'Summons an entity of the specified kind and runs the callback as that entity.'],
  ['withCurrentCtx(action: (ExecutionContext) -> void): void', '将当前执行上下文传给回调。', 'Passes the current execution context to the callback.'],
]
const relationContexts = [
  ['Passengers', '直接乘客', 'direct passengers'], ['Vehicle', '坐骑', 'vehicle'],
  ['Origin', '来源实体', 'origin'], ['Owner', '主人', 'owner'], ['Controller', '控制者', 'controller'],
  ['Leasher', '拴绳的另一端', 'leash holder'], ['Target', '当前目标', 'target'], ['Attacker', '攻击者', 'attacker'],
].map(([name, zh, en]) => [`on${name}(action: (RelationContext) -> void): void`,
  `让当前执行者的${zh}成为回调中的执行者。位置沿用调用处。需要 Minecraft 1.19.4 或更新版本。`,
  `Runs as the executor’s ${en} and keeps the caller’s position. Requires Minecraft 1.19.4 or later.`])

export const intrinsics = [
  ...operations(sourceRoot + 'mni/EntityPoolData.kt', 'mcfpp.minecraft.entity', 'EntityPool', [
    ['init(dimension: Dimension, position: pos3): bool', '在常加载区块的绝对坐标创建或重新打开任务池。', 'Creates or reopens the pool at absolute coordinates in a loaded chunk.'],
    ['add(target: EntityRef<T>, initialState: S): PoolRegistration', '为目标登记一项任务。成功时读取 `handle`。', 'Registers a task for the target. On success, read the `handle` field.'],
    ['add(target: EntityContext, initialState: S): PoolRegistration', '为当前执行实体登记任务。失败时没有 `handle`。', 'Registers a task for the current executor. Failure leaves `handle` absent.'],
    ['remove(handle: PoolHandle): bool', '按句柄回收槽位，保留目标实体。', 'Releases a slot by handle and keeps the target entity.'],
  ]),
  ...operations(sourceRoot + 'core/lang/pool/PoolCallbacks.kt', 'mcfpp.minecraft.entity', 'EntityPool', [
    ['forEach(callback: (PoolEntry<T, S>) -> void): bool', '激活暂存任务并遍历活动槽位。回调内新增的任务从下一轮参与。', 'Activates pending tasks and visits active slots. New tasks join the next traversal.'],
    ['withEntry(handle: PoolHandle, callback: (PoolEntry<T, S>) -> void): bool', '在当前槽位执行回调。槽位复用后句柄指向新任务。', 'Visits the current occupant of a slot. A reused slot gives access to its new task.'],
  ]),
  ...operations(sourceRoot + 'core/lang/pool/PoolCallbacks.kt', 'mcfpp.minecraft.entity', 'PoolEntry', [
    ['withTarget(callback: (EntityRef<T>) -> void): bool', '以目标为执行者，沿用调用处的位置。目标不可用时返回 false。', 'Runs as the target at the caller’s position. Returns false if unavailable.'],
    ['queryTarget(callback: (EntityRef<T>) -> R): PoolQuery<R>', '把回调结果放入 `value` 字段。目标不可用时省略该字段。', 'Stores the callback result in `value`. An unavailable target leaves the field absent.'],
  ]),
  ...operations(sourceRoot + 'mni/EntityPoolData.kt', 'mcfpp.minecraft.entity', 'PoolEntry', [
    ['remove(): void', '回收当前任务的槽位。', 'Releases the slot for the current task.'],
  ]),
  ...operations(collections, 'mcfpp.lang', 'list<E> / ImmutableList<E>', list),
  ...operations(collections, 'mcfpp.lang', 'T', scoped),
  ...operations(collections, 'mcfpp.lang', 'int / float', numeric),
  ...operations(collections, 'mcfpp.lang', null, [
    ['run(action: () -> R): R', '立刻调用一个无参数函数并返回结果。', 'Calls a zero-argument function immediately and returns its result.'],
    ['repeat(times: int, action: (int) -> void): void', '重复运行回调，序号从 0 开始。`times` 小于或等于 0 时跳过回调。', 'Repeats the callback with a zero-based index. A nonpositive count skips the callback.'],
  ]),
  ...operations(collections, 'mcfpp.lang', 'map<E>', [
    ['getOrElse(key: string, fallback: () -> E): E', '按键读取值。键不存在时调用备用函数。', 'Reads the value for a key, or calls the fallback if the key is absent.'],
    ['getOrPut(key: string, fallback: () -> E): E', '读取已有的值。键不存在时调用备用函数，把结果写进 Map，再返回它。', 'Reads the value. If the key is absent, it stores and returns the result of the fallback.'],
    ['values(): list<E>', '按条目顺序返回所有值的副本。', 'Returns a copy of the values in entry order.'],
    ['entries(): list<MapEntry<E>>', '按条目顺序复制键值对。每项可读取 `key` 和 `value`。', 'Copies the entries in order. Each entry exposes `key` and `value`.'],
  ]),
  ...operations(collections, 'mcfpp.lang', 'string', [
    ['toIntOrElse(fallback: () -> int): int', '把字符串转为整数。转换失败时调用备用函数。', 'Parses an integer or calls the fallback if parsing fails.'],
  ]),
  ...operations(collections, 'mcfpp.minecraft', 'GameRule<T>', [
    ['get(): T', '读取当前游戏规则的值。', 'Reads the value of the game rule.'],
    ['set(newValue: T): CommandResult', '修改游戏规则，并返回命令是否成功。', 'Sets the game rule and returns the command result.'],
  ]),
  ...operations(contexts, 'mcfpp.lang', null, globalContexts),
  ...operations(contexts, 'mcfpp.lang', 'entity', entityContexts),
  ...operations(contexts, 'mcfpp.lang', 'ExecutionContext', relationContexts),
  ...operations(sourceRoot + 'core/lang/ref/ReferenceReadCallbacks.kt', 'mcfpp.lang', 'ScoreRef', [
    ['tryRead(action: (int) -> void): bool', '读取分数。读取成功时立即把分数传给回调并返回 `true`。分数为零也算成功。', 'Reads the score. On success it calls the callback immediately and returns `true`. A score of zero counts as success.'],
  ]),
  ...operations(sourceRoot + 'core/lang/ref/ReferenceReadCallbacks.kt', 'mcfpp.lang', 'NBTRef', [
    ['tryRead(action: (T) -> void): bool', '读取目标 NBT。读到值时立即调用回调并返回 `true`。找不到时返回 `false`。', 'Reads the addressed NBT. It calls the callback immediately and returns `true` when the value exists.'],
  ]),
  ...operations(sourceRoot + 'core/lang/entity/EntityTemplates.kt', 'mcfpp.minecraft.entity', '实体模板 / Entity template', [
    ['summon(data: nbt): EntityRef<T>', '在当前位置生成实体，返回保存新实体 UUID 的引用。用 `template.summon({})` 沿用模板配置。传入 NBT 时同名字段以调用提供的值为准。', 'Summons an entity here and returns a reference containing its UUID. Use `template.summon({})` for the template defaults. Fields in the supplied NBT take precedence.'],
    ['summon(position: (pos3 | ContextPosition)): EntityRef<T>', '在给定位置生成实体。使用位置上下文时也切换到它记录的维度。', 'Summons at the supplied position, including its dimension when it comes from a context.'],
  ]),
]

const math = {
  abs: ['返回绝对值。', 'Returns the absolute value.'],
  min: ['返回两个参数中的较小值。', 'Returns the smaller of the two arguments.'],
  max: ['返回两个参数中的较大值。', 'Returns the larger of the two arguments.'],
  floor: ['向下取整，返回不大于参数的最大整数，以浮点数表示。', 'Rounds down to the greatest integer no greater than the argument, represented as a float.'],
  ceil: ['向上取整，返回不小于参数的最小整数，以浮点数表示。', 'Rounds up to the least integer no less than the argument, represented as a float.'],
  trunc: ['去掉小数部分，保留符号。例如 `trunc(-1.8)` 返回 `-1.0`。', 'Drops the fractional part toward zero. For example, `trunc(-1.8)` returns `-1.0`.'],
  round: ['把参数取到最近的整数，以浮点数表示。', 'Returns the nearest integer, represented as a float.'],
  sqrt: ['计算非负数的平方根。', 'Computes the square root of a nonnegative number.'],
  sin: ['返回角度的正弦。角度用弧度表示。', 'Returns the sine of an angle in radians.'],
  cos: ['返回角度的余弦。角度用弧度表示。', 'Returns the cosine of an angle in radians.'],
  pow: ['计算以第一个参数为底、第二个参数为指数的幂。两个参数都是 `float` 时需要 Minecraft 26.3。', 'Raises the first argument to the power of the second. Two `float` arguments require Minecraft 26.3.'],
  nroot: ['计算 `x` 的 `y` 次方根。例如 `nroot(27.0, 3)` 得到 `3.0`。', 'Computes the `y`th root of `x`. For example, `nroot(27.0, 3)` gives `3.0`.'],
  hypot: ['返回二维或三维向量的长度，也就是分量平方和的平方根。', 'Returns the length of a two- or three-dimensional vector, the square root of the sum of its squared components.'],
  floorDiv: ['先除以 `y`，再把商向下取整。`y` 须为非零值。', 'Divides by `y` and rounds the quotient down. The divisor must be nonzero.'],
}
export const referenceNotes = {
  ...Object.fromEntries(Object.entries(math).map(([name, doc]) => [`mcfpp.math:${name}`, doc])),
  'mcfpp.math:Quat.dot': ['返回两个四元数对应分量乘积的和。', 'Sums the products of matching quaternion components.'],
  'mcfpp.math:Quat.normalized': ['返回单位四元数。长度为零时返回 [0, 0, 0, 1]。', 'Returns a unit quaternion. Zero length yields [0, 0, 0, 1].'],
  'mcfpp.math:QuatInterpolation.new': ['保存起点、终点与插值参数。通常用 `prepareSlerp` 计算这些参数。', 'Stores both endpoints and interpolation parameters. Use `prepareSlerp` to compute them.'],
  'mcfpp.minecraft.resource:Storage.new': ['通过资源 ID 选择命令存储。用 `dat()` 访问根节点。', 'Selects command storage by resource ID. Access the root with `dat()`.'],
  'mcfpp.lang:NBTRef.path': ['在当前地址后追加路径，返回指向子节点的引用。', 'Appends a path to this address and returns a reference to the child.'],
  'mcfpp.lang:NBTRef.view': ['保留当前地址，使用 S 的字段布局访问。', 'Keeps the address and selects the field layout of S.'],
  'top.mcfpp.mni.ScoreReferenceData#setScoreRef': ['把来源分数复制到目标。', 'Copies the source score to the destination.'],
  'mcfpp.lang:ScoreRef.add': ['把整数或来源分数加到当前分数。', 'Adds the integer or source score to this score.'],
  'mcfpp.lang:ScoreRef.subtract': ['从当前分数扣除整数或来源分数。', 'Subtracts the integer or source score from this score.'],
  'mcfpp.lang:ScoreRef.multiply': ['把当前分数乘以参数并写回。', 'Multiplies this score by the operand and stores the product.'],
  'mcfpp.lang:ScoreRef.divide': ['把当前分数除以参数并向下取整。除数为零时命令失败。', 'Divides this score by the operand and rounds down. Zero divisors fail the command.'],
  'mcfpp.lang:ScoreRef.modulo': ['按计分板取模规则将余数写回当前分数。', 'Stores the remainder using scoreboard modulo rules.'],
  'mcfpp.lang:ScoreRef.min': ['将当前分数限制在给定上限以内。', 'Caps this score at the supplied value.'],
  'mcfpp.lang:ScoreRef.max': ['将当前分数提高到至少给定下限。', 'Raises this score to at least the supplied value.'],
  'mcfpp.lang:ScoreRef.swap': ['交换两个地址上的分数。', 'Exchanges the scores at the two addresses.'],
  'mcfpp.lang:ScoreRef.increase': ['增加指定数值，省略时加一。', 'Increases this score by the amount, defaulting to one.'],
  'mcfpp.lang:ScoreRef.decrease': ['减去指定数值，省略时减一。', 'Decreases this score by the amount, defaulting to one.'],
}
