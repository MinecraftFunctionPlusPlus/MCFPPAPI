<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useData } from "vitepress";
import ExecutionPanel from "./components/ExecutionPanel.vue";
import GeneratedFiles from "./components/GeneratedFiles.vue";
import SourceEditor from "./components/SourceEditor.vue";
import WorkbenchToolbar from "./components/WorkbenchToolbar.vue";
import { usePlayground } from "./usePlayground";

const { lang } = useData();
const chinese = computed(() => lang.value.startsWith("zh"));
const {
  source,
  files,
  diagnostics,
  compilation,
  execution,
  entry,
  entries,
  showFeedback,
  busy,
  running,
  canCompile,
  canRun,
  runOutput,
  compile,
  runGenerated,
  stop,
  reload,
} = usePlayground(chinese);

const pulse = ref(0);
watch(source, () => pulse.value++);
const commandCount = computed(() => files.value
  .filter((file) => file.path.endsWith(".mcfunction"))
  .reduce((count, file) => count + file.content.split("\n").filter((line) => {
    const command = line.trim();
    return command && !command.startsWith("#");
  }).length, 0));

function compileAndRun() {
  pulse.value++;
  return compile();
}

function runAgain() {
  pulse.value++;
  return runGenerated();
}
</script>

<template>
  <section class="mcfpp-playground" aria-label="MCFPP Playground">
    <h1>Playground</h1>
    <div class="nv-panel playground-toolbar">
      <WorkbenchToolbar :chinese="chinese" :pulse="pulse" :runnable="canCompile" @run="compileAndRun">
        <button
          v-if="compilation.needsReload"
          id="reload"
          type="button"
          class="nv-btn-stone"
          @click="reload"
        >{{ chinese ? "重新加载" : "Reload" }}</button>
      </WorkbenchToolbar>
    </div>
    <div class="playground-workspace">
      <SourceEditor v-model="source" :chinese="chinese" />
      <section class="pane output-pane nv-panel" aria-labelledby="output-title">
        <GeneratedFiles
          :chinese="chinese"
          :files="files"
          :message="compilation.message"
          :diagnostics="diagnostics"
          :failed="compilation.state === 'error'"
        />
      </section>
    </div>
    <ExecutionPanel
      v-model:entry="entry"
      v-model:show-feedback="showFeedback"
      :chinese="chinese"
      :entries="entries"
      :can-run="canRun"
      :busy="busy"
      :running="running"
      :state="execution.state"
      :output="runOutput"
      :message="execution.message"
      @run="runAgain"
      @stop="stop"
    />
    <div class="playground-status nv-slot">
      <span id="status" :data-state="compilation.state" role="status">
        <i class="cb-pip" :class="compilation.state === 'error' ? 'impulse' : 'chain'" aria-hidden="true"></i>
        {{ compilation.status }}
      </span>
      <span id="init-time">{{ compilation.initializationTime }}</span>
      <span v-if="compilation.elapsed" id="compile-time">{{ chinese ? "编译" : "Compile" }} {{ compilation.elapsed }}</span>
      <span v-if="compilation.state === 'success'">{{ chinese ? `生成 ${commandCount} 条命令` : `${commandCount} commands generated` }}</span>
    </div>
  </section>
</template>

<style src="./style.css"></style>
