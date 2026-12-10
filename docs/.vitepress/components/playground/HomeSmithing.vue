<script setup lang="ts">
import CodeWell from "./components/CodeWell.vue";
import WorkbenchToolbar from "./components/WorkbenchToolbar.vue";
import { PREVIEW_CHAT, PREVIEW_OUTPUT, PREVIEW_SOURCE } from "./preview-example";

defineProps<{ chinese: boolean; playgroundLink: string }>();
const commandCount = PREVIEW_OUTPUT.split("\n").filter((line) => !line.startsWith("#")).length;
</script>

<template>
  <section class="home-smithing nv-panel" :aria-label="chinese ? '只读编译示例' : 'Read-only compilation example'">
    <WorkbenchToolbar :chinese="chinese" :playground-link="playgroundLink" />
    <div class="smithing-wells">
      <div class="smithing-source nv-code-well">
        <CodeWell :code="PREVIEW_SOURCE" label="main.mcfpp" plain />
        <div class="smithing-meta">
          <i class="cb-pip impulse" aria-hidden="true"></i>
          {{ chinese ? "只读示例" : "READ-ONLY EXAMPLE" }}
        </div>
      </div>
      <div class="smithing-output">
        <CodeWell :code="PREVIEW_OUTPUT" label="main.mcfunction" commands />
        <div class="smithing-result nv-slot">
          <span>[Chat] {{ PREVIEW_CHAT }}</span>
          <span class="smithing-count">{{ commandCount }} cmds · 0 scoreboard</span>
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
.smithing-source, .smithing-output { display: flex; flex-direction: column; min-width: 0; }
.smithing-output { gap: 12px; }
.smithing-wells .numbered-code { flex: 1; }
.smithing-source .numbered-code { box-shadow: none; }
.smithing-meta, .smithing-result {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  font: 12px/1.55 var(--vp-font-family-mono);
  font-variant-numeric: tabular-nums;
}
.smithing-meta {
  gap: 6px;
  padding: 8px 16px;
  border-top: 1px solid rgb(255 255 255 / 6%);
  color: #8290a3;
  font-size: 11px;
}
.smithing-result { justify-content: space-between; gap: 6px 12px; min-height: 36px; padding: 8px 16px; }
.smithing-count { color: var(--cb-repeat); font-size: 11px; }
@media (min-width: 1024px) {
  .smithing-source .numbered-code { min-height: 331px; }
}
@media (max-width: 1023px) {
  .smithing-wells { grid-template-columns: minmax(0, 1fr); }
  .smithing-output .numbered-code { min-height: 112px; }
}
@media (max-width: 767px) {
  .home-smithing :deep(.workbench-toolbar) { flex-direction: column; align-items: stretch; }
  .home-smithing :deep(.workbench-run) { justify-content: center; width: 100%; }
}
@media (max-width: 639px) {
  .home-smithing { padding: 16px; }
}
</style>
