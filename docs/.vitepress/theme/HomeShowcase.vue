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
    title: "Impulse · Structured source",
    titleZh: "Impulse · 结构化源码入口",
    summary: "Model datapack state with data templates, generics and lambdas. Check types and NBT contracts at compile time.",
    summaryZh: "用 data 结构体、泛型与 Lambda 编写高可读数据包源码，在入口阶段完成静态类型与 NBT 契约校验。",
    file: "src/player_stats.mcfpp",
    tag: "IMPULSE · STRUCTURAL ENTRY",
    source: `${PREVIEW_STRUCTURE}

func main() {
    var p = PlayerStats();
    var power = p.hp + p.level * 2;
    /tellraw @a {"text":"Effective Power: \${power}"}
}`,
    output: "function playground:player_stats/_init_playerstats_0",
  },
  {
    color: "chain",
    title: "Chain · O2 and cross-version builds",
    titleZh: "Chain · O2 优化与跨版本链",
    summary: "Use #if and O2 constant folding to select version-specific code, inline calls and remove excess scoreboard work.",
    summaryZh: `通过 #if MC >= ${minecraftTarget} 与 O2 常量折叠管线，一份源码按目标版本自动裁剪、内联并消除冗余记分板操作。`,
    file: "src/reward.mcfpp",
    tag: "CHAIN · CROSS-VERSION & O2",
    source: `func main() {
    #if MC >= ${minecraftTarget}
        /give @s diamond_sword[custom_name={text:"Blade"}]
    #else
        /give @s diamond_sword
    #endif
}`,
    output: 'give @s diamond_sword[custom_name={text:"Blade"}]',
  },
  {
    color: "repeat",
    title: "Repeating · Vanilla output and MNI",
    titleZh: "Repeating · 原版输出与 MNI 沙盒",
    summary: "Use Kotlin MNI to emit expressions and vanilla commands at compile time. Try generated datapacks in the browser with WasmGC and DSB.",
    summaryZh: "借助 Kotlin MNI 在编译期生成查找表与原生命令，并通过 TeaVM WasmGC + DSB 沙盒在浏览器中即时验证运行结果。",
    file: "src/math_mni.mcfpp",
    tag: "REPEATING · MNI & VANILLA EMIT",
    source: `func answer(): int = showcase.mni.ShowcaseMacros.answer

func main() {
    print(answer())
}`,
    output: 'tellraw @a {"text":"42"}',
  },
] as const;

const selected = ref(0);
</script>

<template>
  <section class="prototype-features" aria-labelledby="showcase-title">
    <div class="feature-controls">
      <div>
        <div class="feature-kicker">IMPULSE · CHAIN · REPEATING</div>
        <h2 id="showcase-title">{{ chinese ? "三色即管线，一色一职责" : "Three colors. Three stages." }}</h2>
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
        >{{ chinese ? example.summaryZh : example.summary }}</p>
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
          <span>EMITTED</span>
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
