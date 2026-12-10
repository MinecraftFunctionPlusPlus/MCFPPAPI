<script setup lang="ts">
import { computed, ref, watch } from "vue";
import type { CompilerDiagnostic, GeneratedFile } from "../types";
import HighlightedCode from "./HighlightedCode.vue";

const props = defineProps<{
  chinese: boolean;
  files: GeneratedFile[];
  message: string;
  diagnostics: CompilerDiagnostic[];
  failed: boolean;
}>();
const selected = ref("");
const output = ref<HTMLPreElement>();
const currentFile = computed(() =>
  props.files.find((file) => file.path === selected.value),
);
// 有产物时只显示文件（包括空文件）；没有产物时在同一区域显示进度或实际诊断。
const outputState = computed(() =>
  currentFile.value ? "file" : props.failed ? "error" : "status",
);
const outputText = computed(() => {
  if (currentFile.value) return currentFile.value.content;
  return props.failed
    ? [props.message, ...props.diagnostics.map((item) => item.message)]
        .filter(Boolean)
        .join("\n\n")
    : props.message;
});

watch(
  () => props.files,
  (files) => {
    const main = files.find((file) => /\/main(?:_|\.)/.test(file.path));
    selected.value = (main ?? files[0])?.path ?? "";
  },
  { immediate: true },
);

watch(outputText, () => {
  output.value?.scrollTo(0, 0);
});
</script>

<template>
  <div class="pane-header">
    <h2 id="output-title"><i class="cb-pip repeat" aria-hidden="true"></i> {{ chinese ? "编译产物" : "Compiler output" }}</h2>
    <span id="file-count">{{ chinese ? `${files.length} 个文件` : `${files.length} files` }}</span>
  </div>
  <div class="file-picker">
    <label for="files">{{ chinese ? "生成文件" : "File" }}</label>
    <select id="files" v-model="selected" class="nv-btn" :disabled="files.length === 0">
      <option v-if="files.length === 0" value="">{{ chinese ? "编译后选择文件" : "Compile to select a file" }}</option>
      <option v-for="file in files" :key="file.path" :value="file.path">
        {{ file.path }}
      </option>
    </select>
  </div>
  <pre
    id="output"
    class="nv-code-well"
    ref="output"
    tabindex="0"
    :data-state="outputState"
    :aria-label="currentFile ? (chinese ? '生成的文件内容' : 'Generated file contents') : (chinese ? '编译状态与诊断' : 'Compiler status and diagnostics')"
    :aria-live="currentFile ? 'off' : 'polite'"
  ><HighlightedCode v-if="currentFile?.path.endsWith('.mcfunction')" :code="outputText" language="mcfunction" /><template v-else>{{ outputText }}</template></pre>
  <div class="pane-footer">
    <span id="selected-file">{{ currentFile?.path ?? (chinese ? "等待编译" : "Waiting for compilation") }}</span>
  </div>
</template>
