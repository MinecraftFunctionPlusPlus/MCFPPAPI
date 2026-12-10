<script setup lang="ts">
const entry = defineModel<string>("entry", { required: true });
const showFeedback = defineModel<boolean>("showFeedback", { required: true });
defineProps<{
  chinese: boolean;
  entries: string[];
  canRun: boolean;
  busy: boolean;
  running: boolean;
  state: string;
  output: string;
  message: string;
}>();
defineEmits<{ run: []; stop: [] }>();
</script>

<template>
  <section class="execution nv-panel" aria-labelledby="execution-title">
    <div class="execution-toolbar">
      <h2 id="execution-title">
        <i class="cb-pip repeat" aria-hidden="true"></i> {{ chinese ? "DSB 运行结果" : "DSB output" }}
      </h2>
      <div class="execution-actions">
        <select
          id="entry"
          v-model="entry"
          class="nv-slot"
          :aria-label="chinese ? '运行入口' : 'Entry function'"
          :disabled="busy || entries.length === 0"
        >
          <option v-if="entries.length === 0" value="">{{ chinese ? "编译后选择入口" : "Compile to select an entry" }}</option>
          <option v-for="id in entries" :key="id" :value="id">{{ id }}</option>
        </select>
        <button
          id="run"
          class="nv-btn-chain"
          :disabled="!canRun"
          @click="$emit('run')"
        >
          {{ chinese ? "运行" : "Run" }}
        </button>
        <button
          v-show="running"
          id="stop"
          class="nv-btn-stone"
          @click="$emit('stop')"
        >
          {{ chinese ? "停止" : "Stop" }}
        </button>
      </div>
    </div>
    <pre
      id="run-output"
      class="nv-code-well"
      :data-state="state"
      tabindex="0"
      :aria-label="chinese ? 'DSB 运行输出' : 'DSB execution output'"
      aria-live="polite"
      >{{ output }}</pre
    >
    <div class="execution-footer">
      <p id="run-message">{{ message }}</p>
      <label
        ><input id="show-feedback" v-model="showFeedback" type="checkbox" />
        {{ chinese ? "命令反馈" : "Command feedback" }}</label
      >
    </div>
  </section>
</template>
