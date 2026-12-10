<script setup lang="ts">
import { onBeforeUnmount, onMounted } from "vue";
import { minecraftTarget } from "../target";

const props = defineProps<{
  chinese: boolean;
  pulse?: number;
  runnable?: boolean;
  playgroundLink?: string;
}>();
const emit = defineEmits<{ run: [] }>();

function shortcuts(event: KeyboardEvent) {
  if (event.defaultPrevented || event.isComposing || event.repeat) return;
  const target = event.target instanceof Element ? event.target : null;
  if (target?.closest('[role="dialog"], .VPLocalSearchBox')) return;
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    if (props.runnable) {
      event.preventDefault();
      emit("run");
    }
    return;
  }
}

onMounted(() => {
  if (!props.playgroundLink) window.addEventListener("keydown", shortcuts);
});
onBeforeUnmount(() => window.removeEventListener("keydown", shortcuts));
</script>

<template>
  <div class="workbench-toolbar">
    <div class="workbench-flow">
      <span class="workbench-slot nv-slot"><i class="cb-pip impulse"></i>main.mcfpp</span>
      <span class="flow-symbol" aria-hidden="true">+</span>
      <span class="workbench-slot nv-slot"><i class="cb-pip chain"></i>O2 Pipeline</span>
      <span class="workbench-slot nv-slot">MC {{ minecraftTarget }}</span>
      <svg class="flow-symbol flow-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
      <span class="workbench-slot nv-slot"><i class="cb-pip repeat"></i>main.mcfunction</span>
    </div>
    <div class="workbench-actions">
      <slot />
      <a v-if="playgroundLink" class="nv-btn-chain workbench-run" :href="playgroundLink">
        {{ chinese ? "打开 Playground" : "Open Playground" }}
      </a>
      <button
        v-else
        id="compile"
        type="button"
        class="nv-btn-chain workbench-run"
        :disabled="!runnable"
        aria-keyshortcuts="Control+Enter Meta+Enter"
        @click="$emit('run')"
      >
        {{ chinese ? "在 DSB 中运行" : "Run in DSB" }} <kbd class="nv-kbd" aria-hidden="true">Ctrl ↵</kbd>
      </button>
    </div>
  </div>
  <div class="signal-rail" aria-hidden="true">
    <span v-if="pulse" :key="pulse" class="signal-pulse firing"></span>
  </div>
</template>

<style>
.workbench-toolbar, .workbench-flow, .workbench-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.workbench-toolbar { justify-content: space-between; padding: 12px; }
.workbench-slot, .workbench-run {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding: 0 10px;
  white-space: nowrap;
}
.workbench-slot {
  font: 12px var(--vp-font-family-mono);
  font-variant-numeric: tabular-nums;
  color: var(--ink-1);
}
.workbench-run { font-size: 13px; }
.workbench-run:disabled { opacity: 0.58; cursor: default; }
.flow-symbol { color: var(--ink-2); font-family: var(--vp-font-family-mono); }
.flow-arrow { width: 16px; height: 16px; }
@media (max-width: 480px) {
  .workbench-toolbar { padding: 8px; }
  .workbench-flow { gap: 6px; }
  .workbench-slot { padding-inline: 7px; }
}
</style>
