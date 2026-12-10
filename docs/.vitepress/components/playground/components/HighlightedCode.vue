<script setup lang="ts">
import type { CodeLanguage } from "../../../theme/code-syntax";
import { useHighlightedLines } from "../editor/highlight";

const props = defineProps<{ code: string; language: CodeLanguage; numbered?: boolean }>();
const lines = useHighlightedLines(() => props.code, () => props.language);
</script>

<template>
  <code class="highlighted-code"><template v-for="(line, index) in lines" :key="index"><span
    :class="{ 'code-line': numbered }"
  ><span v-if="numbered" class="ln" aria-hidden="true">{{ index + 1 }}</span><span
    :class="{ 'code-text': numbered }"
  ><span v-for="(token, offset) of line" :key="offset" :style="token.style">{{ token.content }}</span></span></span>{{ !numbered && index < lines.length - 1 ? "\n" : "" }}</template></code>
</template>

<style scoped>
.highlighted-code { font: inherit; font-variant-numeric: inherit; }
.code-line { display: grid; grid-template-columns: 22px minmax(0, 1fr); gap: 14px; min-height: 1.72em; }
.code-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.ln { user-select: none; text-align: right; color: var(--syn-linenr); }
</style>
