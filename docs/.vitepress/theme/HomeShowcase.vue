<script setup lang="ts">
import { ref } from "vue";
import CodeWell from "../components/playground/components/CodeWell.vue";
import HighlightedCode from "../components/playground/components/HighlightedCode.vue";
import { PREVIEW_STRUCTURE } from "../components/playground/preview-example";
import { minecraftTarget } from "../components/playground/target";

defineProps<{ chinese: boolean }>();
const examples = [
  {
    color: "impulse",
    title: "Calculate a player’s power",
    titleZh: "用数据模板计算战力",
    summary: "PlayerStats starts with 20 health and level 5. Each level adds two points, so main prints 30. Change level to 6 to get 32.",
    summaryZh: "PlayerStats 的默认生命值是 20，等级是 5。每级增加两点战力，运行 main 会打印 30。把等级改成 6，结果变为 32。",
    file: "src/main/mcfpp/player_stats.mcfpp",
    tag: "DATA",
    source: `${PREVIEW_STRUCTURE}

@Run
func main() {
    var p = PlayerStats()
    var power = p.hp + p.level * 2
    print(power)
}`,
    output: 'data modify storage mcfpp:system stack_frame prepend value {"p":{"hp":20,"level":5}}',
  },
  {
    color: "chain",
    title: "Choose a reward for each version",
    titleZh: "按目标版本发放奖励",
    summary: "The compiler selects a branch from the version in mcfpp.toml. Run main as a player on 26.3 for two apples. Build for 26.2 to get one.",
    summaryZh: "编译器依据 mcfpp.toml 的 version 选择分支。以玩家身份运行 main，26.3 版发两个苹果。将目标改成 26.2 再构建，奖励就变成一个。",
    file: "src/main/mcfpp/reward.mcfpp",
    tag: "#IF",
    source: `@Run
func main() {
#if MC >= ${minecraftTarget}
    /give @s minecraft:apple 2
#else
    /give @s minecraft:apple 1
#endif
}`,
    output: "give @s minecraft:apple 2",
  },
  {
    color: "repeat",
    title: "Call Kotlin at build time",
    titleZh: "在编译期调用 Kotlin",
    summary: "Add the Answers provider from the MNIFunction guide to an MNI project. It supplies 42 during compilation. The world runs the generated tellraw command.",
    summaryZh: "在 MNI 工程中加入 MNIFunction 教程里的 Answers 提供者。编译时由 Kotlin 返回 42，游戏中执行生成的 tellraw 命令。",
    file: "src/main/mcfpp/answer.mcfpp",
    tag: "MNI",
    source: `func answer(): int = example.mni.Answers.answer

@Run
func main() {
    print(answer())
}`,
    output: 'tellraw @a "42"',
  },
] as const;

const selected = ref(0);
</script>

<template>
  <section class="prototype-features" aria-labelledby="showcase-title">
    <div class="feature-controls">
      <div>
        <div class="feature-kicker">MCFPP 0.2.0 · MC {{ minecraftTarget }}</div>
        <h2 id="showcase-title">{{ chinese ? "从源码到游戏命令" : "From source to commands" }}</h2>
      </div>
      <div class="focus-list">
        <button
          v-for="(example, i) in examples"
          :key="example.color"
          type="button"
          class="focus-row"
          :data-tone="example.color"
          :aria-pressed="i === selected"
          aria-controls="feature-preview"
          :aria-describedby="i === selected ? `feature-summary-${example.color}` : undefined"
          @click="selected = i"
        >
          <span class="focus-number nv-slot" aria-hidden="true">0{{ i + 1 }}</span>
          <span class="focus-title">
            <i class="cb-pip" :class="example.color" aria-hidden="true"></i>
            <span>{{ chinese ? example.titleZh : example.title }}</span>
          </span>
        </button>
      </div>
      <div class="focus-details">
        <p
          v-for="(example, i) in examples"
          :id="`feature-summary-${example.color}`"
          :key="example.color"
          class="focus-summary"
          :aria-hidden="i !== selected"
        >{{ chinese ? example.summaryZh : example.summary }}
          <a v-if="example.color === 'repeat' && i === selected" class="mni-guide" :href="chinese ? '/zh/api/annotation/mnifunction.html' : '/en/api/annotation/mnifunction.html'">{{ chinese ? "查看 Kotlin 代码" : "View Kotlin code" }}</a>
        </p>
      </div>
    </div>
    <div id="feature-preview" class="feature-preview nv-panel">
      <div
        v-for="(example, i) in examples"
        :key="example.color"
        class="feature-content"
        :data-tone="example.color"
        :aria-hidden="i !== selected"
      >
        <div class="preview-caption">
          <span><i class="cb-pip" :class="example.color" aria-hidden="true"></i>{{ example.file }}</span>
          <span>{{ example.tag }}</span>
        </div>
        <CodeWell :code="example.source" :label="example.file" language="mcfpp" />
        <div class="feature-emit nv-slot">
          <span>{{ chinese ? "命令节选" : "EXCERPT" }}</span>
          <HighlightedCode :code="example.output" language="mcfunction" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.prototype-features {
  --feature-color: var(--cb-impulse);
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 56px;
  align-items: center;
  padding-block: 96px;
  border-top: 1px solid var(--hairline);
}
[data-tone="chain"] { --feature-color: var(--cb-chain); }
[data-tone="repeat"] { --feature-color: var(--cb-repeat); }
.feature-controls { grid-column: span 5; min-width: 0; }
.feature-kicker { color: var(--ink-3); font: 11px/1.5 var(--vp-font-family-mono); letter-spacing: .16em; }
.feature-controls h2 {
  margin-top: 8px;
  font: 700 36px/40px var(--font-display);
  letter-spacing: -.03em;
  text-wrap: balance;
}
.focus-list { display: grid; gap: 20px; margin-top: 32px; }
.focus-row {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  text-align: start;
  opacity: .52;
  transition: opacity .16s ease;
}
.focus-row:hover { opacity: .86; }
.focus-row[aria-pressed="true"] { opacity: 1; }
.focus-number {
  display: grid;
  place-items: center;
  flex: 0 0 40px;
  height: 40px;
  margin-top: 2px;
  border: 1px solid transparent;
  color: var(--ink-3);
  font: 600 12px/16px var(--vp-font-family-mono);
}
.focus-row[aria-pressed="true"] .focus-number {
  color: var(--feature-color);
  background-color: color-mix(in srgb, var(--feature-color) 16%, var(--bg-panel));
  border-color: var(--feature-color);
  box-shadow: none;
}
.focus-title { display: flex; align-items: center; gap: 8px; font: 600 18px/28px var(--font-display); letter-spacing: -.03em; }
.focus-details { display: grid; margin-top: 10px; padding-inline-start: 56px; }
.focus-summary { grid-area: 1 / 1; font-size: 14px; line-height: 1.625; color: var(--ink-2); }
.mni-guide { color: var(--vp-c-brand-1); text-decoration: underline; }
.feature-preview {
  grid-column: span 7;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto 1fr auto;
  gap: 12px;
  min-width: 0;
  padding: 20px;
}
/* Lay out every example so captions, code and output share the same row sizes. */
.feature-content {
  display: grid;
  grid-area: 1 / 1 / 4 / 2;
  grid-template-rows: auto 1fr auto;
  grid-template-rows: subgrid;
  gap: inherit;
}
:is(.focus-summary, .feature-content)[aria-hidden="true"] { visibility: hidden; }
.feature-content[aria-hidden="false"] { animation: feature-swap .14s ease-out; }
.feature-content .numbered-code { min-height: 175px; padding-block: 20px; }
.preview-caption { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding-inline: 4px; font: 11px/16px var(--vp-font-family-mono); }
.preview-caption span:first-child { display: inline-flex; align-items: center; gap: 8px; min-width: 0; overflow-wrap: anywhere; }
.preview-caption span:last-child { color: var(--feature-color); text-align: end; }
.feature-emit {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  box-shadow: inset 2px 0 var(--feature-color), var(--slot-bevel);
  font: 12px/16px var(--vp-font-family-mono);
}
.feature-emit > span { color: var(--ink-3); }
.feature-emit code { min-width: 0; overflow-wrap: anywhere; }
@keyframes feature-swap {
  from { opacity: .35; }
  to { opacity: 1; }
}
@media (max-width: 1023px) {
  .prototype-features { grid-template-columns: minmax(0, 1fr); gap: 48px; }
  .feature-controls, .feature-preview { grid-column: auto; }
}
@media (max-width: 639px) {
  .prototype-features { padding-block: 64px; }
  .feature-controls h2 { font-size: 30px; line-height: 36px; }
  .feature-preview { padding: 16px; }
  .feature-emit { align-items: flex-start; flex-direction: column; }
  .feature-emit code { max-width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .feature-content[aria-hidden="false"] { animation: none; }
}
</style>
