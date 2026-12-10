import type { LanguageRegistration, ThemeRegistration } from "shiki/core";
import mcfpp from "../../assets/lang/mcfpp.json";
import mcfunction from "../../assets/lang/mcfunction.json";

export type CodeLanguage = "mcfpp" | "mcfunction";
// TextMate supplies the internal $self and $base rules when loading these grammars.
export const codeLanguages = [mcfpp, mcfunction] as unknown as LanguageRegistration[];
export const codeTheme = {
  name: "mcfpp-deepslate",
  type: "dark",
  colors: { "editor.background": "#090B0F", "editor.foreground": "#E2E8F0" },
  tokenColors: [
    { scope: ["keyword", "storage"], settings: { foreground: "#E28750" } },
    { scope: ["entity.name.type", "entity.name.class", "support.type"], settings: { foreground: "#58C2A8" } },
    { scope: ["constant", "entity.name.function", "support.function"], settings: { foreground: "#B79CFF" } },
    { scope: ["string"], settings: { foreground: "#E9D28F" } },
    { scope: ["comment"], settings: { foreground: "#8290A3", fontStyle: "italic" } },
  ],
} satisfies ThemeRegistration;
