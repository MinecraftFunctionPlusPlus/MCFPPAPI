<script setup lang="ts">
import type { CodeLanguage } from "../../../theme/code-syntax";
import HighlightedCode from "./HighlightedCode.vue";

defineProps<{ code: string; language: CodeLanguage; label?: string }>();
</script>

<template>
  <pre class="nv-code-well numbered-code" :aria-label="label"><HighlightedCode :code="code.trimEnd()" :language="language" numbered /></pre>
</template>

<style scoped>
.numbered-code { min-width: 0; margin: 0; padding: 20px; }
@media (max-width: 639px) {
  .numbered-code { padding: 16px; }
}
</style>
