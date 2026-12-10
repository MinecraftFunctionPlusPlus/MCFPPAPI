<script setup lang="ts">
import { computed, ref } from "vue";
import CodeWell from "./components/CodeWell.vue";
import WorkbenchToolbar from "./components/WorkbenchToolbar.vue";
import { PREVIEW_CHAT, PREVIEW_OUTPUTS, PREVIEW_SOURCE } from "./preview-example";

defineProps<{ chinese: boolean; playgroundLink: string }>();
const optimization = ref<keyof typeof PREVIEW_OUTPUTS>(2);
const pulse = ref(0);
const output = computed(() => PREVIEW_OUTPUTS[optimization.value]);
const commandCount = computed(() => output.value.split("\n").filter((line) => line && !line.startsWith("#")).length);

function toggleOptimization() {
  optimization.value = optimization.value === 2 ? 0 : 2;
  pulse.value++;
}
</script>

<template>
  <section class="home-smithing nv-panel" :aria-label="chinese ? '只读编译示例' : 'Read-only compilation example'">
    <WorkbenchToolbar
      :chinese="chinese"
      :playground-link="playgroundLink"
      :optimization="optimization"
      :pulse="pulse"
      @toggle-optimization="toggleOptimization"
    />
    <div class="smithing-wells">
      <div class="smithing-source nv-code-well">
        <CodeWell :code="PREVIEW_SOURCE" label="main.mcfpp" language="mcfpp" />
      </div>
      <div id="smithing-output" class="smithing-output">
        <CodeWell
          v-for="(code, level) in PREVIEW_OUTPUTS"
          :key="level"
          :code="code"
          :aria-hidden="Number(level) !== optimization"
          label="main.mcfunction"
          language="mcfunction"
        />
        <div class="smithing-result nv-slot" aria-live="polite">
          <span>[Chat] {{ PREVIEW_CHAT }}</span>
          <span class="smithing-count">Commands: {{ commandCount }} · 0 scoreboard</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-smithing { padding: 20px; }
.home-smithing :deep(.workbench-toolbar) { padding: 0; gap: 14px; }
.home-smithing :deep(.workbench-slot) { min-height: 32px; padding: 8px 12px; line-height: 16px; }
.home-smithing :deep(.workbench-slot:first-child) { box-shadow: inset 2px 0 var(--cb-impulse), var(--slot-bevel); }
.home-smithing :deep(.workbench-slot:last-child) { box-shadow: inset 2px 0 var(--cb-repeat), var(--slot-bevel); }
.home-smithing :deep(.workbench-run) { padding: 8px 14px; font: 600 12px/16px var(--vp-font-family-mono); }
.home-smithing :deep(.signal-rail) { margin-block: 14px; }
.smithing-wells {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.smithing-source { display: flex; flex-direction: column; min-width: 0; }
.smithing-source .numbered-code { flex: 1; box-shadow: none; }
.smithing-output {
  display: grid;
  grid-template-rows: 1fr auto;
  min-width: 0;
  gap: 12px;
}
/* Both outputs share a row sized by the longer example at the current width. */
.smithing-output .numbered-code { grid-area: 1 / 1; }
.smithing-output > .numbered-code[aria-hidden="true"] { visibility: hidden; }
.smithing-result {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  font: 12px/1.55 var(--vp-font-family-mono);
  font-variant-numeric: tabular-nums;
  justify-content: space-between;
  gap: 6px 12px;
  min-height: 36px;
  padding: 8px 16px;
}
.smithing-count { color: var(--cb-repeat); font-size: 11px; }
@media (min-width: 1024px) {
  .smithing-source .numbered-code { min-height: 331px; }
}
@media (max-width: 1023px) {
  .smithing-wells { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 767px) {
  .home-smithing :deep(.workbench-toolbar) { flex-direction: column; align-items: stretch; }
  .home-smithing :deep(.workbench-run) { justify-content: center; width: 100%; }
}
@media (max-width: 639px) {
  .home-smithing { padding: 16px; }
}
</style>
