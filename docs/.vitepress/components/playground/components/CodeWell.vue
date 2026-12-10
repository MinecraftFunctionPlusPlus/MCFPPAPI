<script setup lang="ts">
import { computed } from "vue";
import { highlightSource } from "../editor/highlight";

const props = defineProps<{ code: string; commands?: boolean; plain?: boolean; label?: string }>();
const tokenize = (line: string) => highlightSource(line).map((token) => ({ ...token, text: token.text.replace(/\n$/, "") }));
const lines = computed(() => props.code.trimEnd().split("\n").map((line) => {
  if (props.plain) return [{ text: line, kind: undefined }];
  if (/^\s*#(?:if|elif|else|endif)\b/.test(line)) return [{ text: line, kind: "directive" }];
  if (!props.commands) return tokenize(line);
  if (line.startsWith("#")) return [{ text: line, kind: "comment" }];
  const [command, args] = /^(\S*)(.*)$/.exec(line)?.slice(1) ?? ["", line];
  return [{ text: command, kind: "command" }, ...tokenize(args)];
}));
</script>

<template>
  <pre class="nv-code-well numbered-code" :aria-label="label"><code><span
    v-for="(line, i) in lines"
    :key="i"
    class="code-line"
  ><span class="ln" aria-hidden="true">{{ i + 1 }}</span><span class="code-text"><span
    v-for="(token, j) in line"
    :key="j"
    :class="token.kind && `token-${token.kind}`"
  >{{ token.text }}</span></span></span></code></pre>
</template>

<style scoped>
.numbered-code { min-width: 0; margin: 0; padding: 20px; }
.numbered-code code { display: block; }
.code-line { display: grid; grid-template-columns: 22px minmax(0, 1fr); gap: 14px; min-height: 1.72em; }
.code-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.ln {
  user-select: none;
  text-align: right;
  color: var(--syn-linenr);
}
.token-command, .token-keyword { color: var(--syn-repeat); }
.token-number, .token-directive { color: var(--syn-impulse); }
.token-comment { color: var(--syn-comment); }
@media (max-width: 639px) {
  .numbered-code { padding: 16px; }
}
</style>
