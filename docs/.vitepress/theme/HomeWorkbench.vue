<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";
import { useData, withBase } from "vitepress";
import HomeSmithing from "../components/playground/HomeSmithing.vue";
import HomeShowcase from "./HomeShowcase.vue";

const { lang, site } = useData();
const chinese = computed(() => lang.value.startsWith("zh"));
const locale = computed(() => chinese.value ? "zh" : "en");
const quickstart = computed(() => withBase(`/${locale.value}/quickstart/`));
const playground = computed(() => withBase(`/${locale.value}/playground${site.value.cleanUrls ? "" : ".html"}`));
const logo = withBase("/logo-dark.svg");
const repository = "https://github.com/MinecraftFunctionPlusPlus/MCFPP";
const command = "mcfpp init demo && cd demo && mcfpp build -O 2";
const notice = ref("");
let noticeTimer: ReturnType<typeof setTimeout> | undefined;

function announce(message: string) {
  clearTimeout(noticeTimer);
  notice.value = message;
  noticeTimer = setTimeout(() => { notice.value = ""; }, 1800);
}

async function copy() {
  try {
    await navigator.clipboard.writeText(command);
    announce(chinese.value ? "已复制安装命令" : "Setup command copied");
  } catch {
    announce(chinese.value ? "复制失败，请选择命令手动复制" : "Copy failed. Select the command to copy it.");
  }
}

onBeforeUnmount(() => clearTimeout(noticeTimer));
</script>

<template>
  <div class="home-prototype">
    <main id="top" class="prototype-container">
      <section class="prototype-hero" aria-labelledby="workbench-title">
        <div class="prototype-intro">
          <div class="hero-meta">
            <div class="hero-base nv-panel">
              <span class="nv-slot"><img :src="logo" alt="MCFPP" width="44" height="44"></span>
            </div>
            <span class="hero-version">0.1.0-BETA // MINECRAFT JAVA EDITION</span>
          </div>
          <h1 id="workbench-title">Typed. Cross-Version.<br>Pure Vanilla.</h1>
          <p>{{ chinese
            ? "面向 Minecraft 数据包的现代静态类型编译器。把抽象留在编译期，把零冗余的原版命令留给游戏。"
            : "A modern statically typed compiler for Minecraft datapacks. Keep abstractions at compile time and send optimized vanilla commands to the game." }}</p>
          <div class="hero-actions">
            <a class="nv-btn nv-btn-impulse" href="#install">Get Started
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
            <a class="nv-btn" href="#focus">Explore Architecture</a>
          </div>
        </div>
        <HomeSmithing id="smithing-stage" :chinese="chinese" :playground-link="playground" />
      </section>

      <HomeShowcase id="focus" :chinese="chinese" />

      <section id="install" class="prototype-install" aria-labelledby="install-title">
        <div>
          <h2 id="install-title">{{ chinese ? "数秒上手，零模组运行" : "Start in seconds. Run without mods." }}</h2>
          <p v-if="chinese">使用 <a :href="quickstart">CLI 初始化项目</a>，或在浏览器 <a :href="playground">Playground</a> 中零配置体验 WasmGC 实时编译。</p>
          <p v-else><a :href="quickstart">Create a project with the CLI</a>, or try WasmGC compilation in the browser <a :href="playground">Playground</a>.</p>
          <div class="install-command nv-panel">
            <div class="nv-slot"><span aria-hidden="true">$</span> <code>{{ command }}</code></div>
            <button type="button" class="nv-btn" @click="copy">Copy</button>
          </div>
        </div>
      </section>
    </main>

    <footer class="prototype-footer">
      <div class="prototype-container">
        <span>MCFPP · Typed. Cross-Version. Vanilla.</span>
        <a :href="repository">{{ repository }}</a>
      </div>
    </footer>
    <div class="prototype-notice nv-panel" role="status" :class="{ visible: notice }">{{ notice }}</div>
  </div>
</template>

<style>
.home-prototype {
  --prototype-mono: var(--vp-font-family-mono);
  font-variant-numeric: tabular-nums;
}
.VPHome:has(.home-prototype) { padding-bottom: 0; }
.prototype-container {
  width: min(100%, 1024px);
  margin-inline: auto;
  padding-inline: 24px;
}
.hero-base img { object-fit: contain; }
.home-prototype :is(#top, #smithing-stage, #install, #focus) { scroll-margin-top: 80px; }
.prototype-hero { padding: 80px 0 112px; }
.prototype-intro { max-width: 672px; margin-inline: auto; text-align: center; }
.prototype-intro > * + * { margin-top: 20px; }
.hero-meta { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.hero-base { padding: 8px; }
.hero-base span { display: grid; place-items: center; width: 56px; height: 56px; }
.hero-version { color: var(--ink-3); font: 11px/1.5 var(--prototype-mono); letter-spacing: .14em; }
.prototype-intro h1 {
  font: 700 60px/1 var(--font-display);
  letter-spacing: -.03em;
}
.prototype-intro p {
  max-width: 560px;
  margin-inline: auto;
  color: var(--ink-2);
  font-size: 18px;
  line-height: 28px;
}
.hero-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  width: max-content;
  max-width: 100%;
  margin-inline: auto;
  padding-top: 8px;
}
.hero-actions a {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 10px 24px;
  font-size: 14px;
  line-height: 20px;
}
.hero-actions svg { width: 16px; height: 16px; }
.prototype-hero .home-smithing { margin-top: 56px; }
.prototype-install { padding-block: 96px; border-top: 1px solid var(--hairline); text-align: center; }
.prototype-install > div { max-width: 512px; margin-inline: auto; }
.prototype-install h2 { font: 700 30px/1.2 var(--font-display); letter-spacing: -.03em; }
.prototype-install p { max-width: 480px; margin: 24px auto; font-size: 14px; line-height: 1.625; color: var(--ink-2); }
.prototype-install a:hover { color: var(--ink-1); text-decoration: underline; }
.install-command { display: inline-flex; align-items: center; gap: 8px; padding: 8px; max-width: 100%; }
.install-command .nv-slot {
  display: flex;
  gap: 10px;
  padding: 8px 14px;
  min-width: 0;
  text-align: start;
  overflow-wrap: anywhere;
}
.install-command .nv-slot, .install-command button { font: 12px/16px var(--prototype-mono); }
.install-command .nv-slot span { color: var(--accent-link); }
.install-command button { padding: 8px 12px; }
.prototype-footer { border-top: 1px solid var(--hairline); padding-block: 32px; }
.prototype-footer .prototype-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
  color: var(--ink-2);
  font-size: 12px;
  line-height: 16px;
}
.prototype-footer a { overflow-wrap: anywhere; font-family: var(--prototype-mono); }
.prototype-footer a:hover { color: var(--accent-link); }
.prototype-notice {
  position: fixed;
  z-index: 50;
  top: 80px;
  right: 24px;
  padding: 8px 14px;
  font: 12px/16px var(--prototype-mono);
}
.prototype-notice:not(.visible) {
  width: 1px;
  height: 1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
}
@media (max-width: 639px) {
  .prototype-hero { padding-block: 56px 80px; }
  .prototype-intro h1 { font-size: 36px; line-height: 1.08; }
  .prototype-intro p { font-size: 16px; line-height: 26px; }
  .prototype-install { padding-block: 64px; }
}
@media (max-width: 459px) {
  .hero-actions { grid-template-columns: minmax(0, 1fr); }
}
</style>
