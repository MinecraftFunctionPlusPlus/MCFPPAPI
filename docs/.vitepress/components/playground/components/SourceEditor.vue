<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import { highlightSource } from "../editor/highlight";

defineProps<{ chinese: boolean }>();
const source = defineModel<string>({ required: true });
const textarea = ref<HTMLTextAreaElement>();
const mirror = ref<HTMLPreElement>();
const highlighted = computed(() => highlightSource(source.value));
let leaveOnTab = false;

function syncScroll(): void {
  if (!textarea.value || !mirror.value) return;
  mirror.value.scrollTop = textarea.value.scrollTop;
  mirror.value.scrollLeft = textarea.value.scrollLeft;
}

function handleKeydown(event: KeyboardEvent): void {
  const input = textarea.value;
  if (!input || event.isComposing) return;

  if (event.key === "Escape") leaveOnTab = true;
  if (event.key === "Tab" && !event.shiftKey && !leaveOnTab) {
    event.preventDefault();
    input.setRangeText("    ", input.selectionStart, input.selectionEnd, "end");
    source.value = input.value;
  }
  if (event.key !== "Escape") leaveOnTab = false;
}

// 等 Vue 更新镜像后再同步，避免长文本或换行改变镜像尺寸时滚动错位。
watch(source, async () => {
  await nextTick();
  syncScroll();
});
</script>

<template>
  <section class="pane editor-pane nv-panel" aria-labelledby="source-title">
    <div class="pane-header">
      <h2 id="source-title">
        <span class="cb-pip impulse" aria-hidden="true"></span> main.mcfpp
      </h2>
    </div>
    <div class="source-editor nv-code-well">
      <!-- 镜像只负责着色，输入、光标、选择和辅助技术仍使用原生文本框。 -->
      <pre
        id="source-highlight"
        ref="mirror"
        class="source-highlight"
        aria-hidden="true"
      ><span
        v-for="(token, index) in highlighted"
        :key="index"
        :class="token.kind ? `token-${token.kind}` : undefined"
      >{{ token.text }}</span></pre>
      <textarea
        id="source"
        ref="textarea"
        v-model="source"
        :aria-label="chinese ? 'main.mcfpp 源代码' : 'main.mcfpp source code'"
        spellcheck="false"
        autocapitalize="off"
        autocomplete="off"
        wrap="off"
        @scroll="syncScroll"
        @keydown="handleKeydown"
        @blur="leaveOnTab = false"
      ></textarea>
    </div>
    <div class="pane-footer">
      {{ chinese ? "Tab 缩进 · Esc 后按 Tab 离开编辑器" : "Tab to indent · Esc then Tab to leave the editor" }}
    </div>
  </section>
</template>

<style>
.source-editor { position: relative; flex: 1; min-height: 0; }
.source-editor textarea, .source-editor .source-highlight {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 16px;
  font: inherit;
  tab-size: 4;
  white-space: pre;
  overflow-wrap: normal;
  overflow: auto;
  scrollbar-width: thin;
}
.source-editor textarea {
  background: transparent;
  border: 0;
  color: transparent;
  -webkit-text-fill-color: transparent;
  resize: none;
  caret-color: var(--syn-impulse);
}
.source-editor textarea::selection { background: rgb(88 194 168 / 33%); }
.source-editor textarea:focus-visible { outline-offset: -2px; }
.source-editor .source-highlight { pointer-events: none; scrollbar-color: transparent transparent; }
.token-keyword, .token-annotation { color: var(--syn-impulse); }
.token-type, .token-function { color: var(--syn-chain); }
.token-number, .token-literal { color: var(--syn-repeat); }
.token-string { color: var(--syn-string); }
.token-comment { color: #8290a3; }
@media (forced-colors: active) {
  .source-editor .source-highlight { visibility: hidden; }
  .source-editor textarea { color: CanvasText; -webkit-text-fill-color: CanvasText; }
}
</style>
