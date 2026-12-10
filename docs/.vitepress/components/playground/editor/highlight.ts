import { computed, onMounted, shallowRef, toValue, type MaybeRefOrGetter } from "vue";
import type { CodeLanguage } from "../../../theme/code-syntax";

interface CodeToken {
  content: string;
  style?: Record<string, string>;
}

type Highlight = (source: string, language: CodeLanguage) => CodeToken[][];
let loading: Promise<Highlight | undefined> | undefined;

function load(): Promise<Highlight | undefined> {
  loading ??= Promise.all([
    import("shiki/core"),
    import("../../../theme/code-syntax"),
  ]).then(async ([{ getHighlighterCore, getTokenStyleObject }, { codeLanguages, codeTheme }]) => {
    const highlighter = await getHighlighterCore({
      langs: codeLanguages,
      themes: [codeTheme],
      loadWasm: import("shiki/wasm"),
    });
    const highlight: Highlight = (source, lang) => highlighter
      .codeToTokensBase(source, { lang, theme: codeTheme.name })
      .map((line) => line.map((token) => ({ content: token.content, style: getTokenStyleObject(token) })));
    return highlight;
  }).catch((error) => {
    console.warn("Could not load the documentation syntax highlighter.", error);
    return undefined;
  });
  return loading;
}

export function useHighlightedLines(
  source: MaybeRefOrGetter<string>,
  language: MaybeRefOrGetter<CodeLanguage>,
) {
  const highlight = shallowRef<Highlight>();
  onMounted(async () => { highlight.value = await load(); });
  return computed<CodeToken[][]>(() => {
    const text = toValue(source);
    return highlight.value?.(text, toValue(language)) ?? text.split(/\r?\n/).map((content) => [{ content }]);
  });
}
