import { defineConfig } from 'vitepress'
import { sidebar } from './sidebar'
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { loadCatalogs, transformerApiHover } from './components/api-hover/transformer.mjs'
import { loadSnippetAnalysis } from './components/api-hover/analysis.mjs'
import { loadLocalizations } from './components/api-hover/i18n.mjs'
import { addStdlibReference } from './components/api-hover/reference.mjs'

import { codeLanguages, codeTheme } from './theme/code-syntax'
import stdlibReference from '../assets/stdlib-reference.json'

const navigation = (locale: 'zh' | 'en') => {
  const home = `/${locale}/`
  const chinese = locale === 'zh'
  return [
    { text: chinese ? '首页' : 'Home', link: home },
    { text: chinese ? '开发指南' : 'Guide', link: `${home}quickstart/`, activeMatch: `^${home}(quickstart/|overview)` },
    { text: chinese ? '示例' : 'Examples', link: `${home}examples/`, activeMatch: `^${home}examples/` },
    { text: chinese ? 'API 参考' : 'API', link: `${home}api/`, activeMatch: `^${home}api/` },
    { text: 'Playground', link: `${home}playground` },
  ]
}

// DSB Worker 文件带内容哈希，通过安装包定位并交给站点的 Vite 处理。
const sandboxAssets = new URL('./assets/', import.meta.resolve('@datapack-sandbox/vitepress-playground'))
const sandboxWorkers = readdirSync(sandboxAssets).filter(name => /^worker-.+\.js$/.test(name))
if (sandboxWorkers.length !== 1) throw new Error('DSB 安装包必须包含一个浏览器 Worker 入口。')
const sandboxWorker = fileURLToPath(new URL(sandboxWorkers[0], sandboxAssets))

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "MCFPP",
  description: "Change the way you develop Minecraft Datapacks",
  appearance: 'force-dark',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'preconnect', href: 'https://cdn.jsdelivr.net', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400..700&display=swap' }],
    ['link', {
      rel: 'stylesheet',
      href: 'https://cdn.jsdelivr.net/npm/@fontsource-variable/noto-sans-sc@5.3.1/wght.css',
      media: 'print',
      onload: "this.media='all'"
    }]
  ],
  themeConfig: {
    logo: { src: '/logo-dark.svg', alt: '' },
    nav: navigation('en'),

    search: {
      provider: 'local',
      options: {
        locales: {
          zh: { translations: {
            button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
            modal: {
              noResultsText: '没有匹配的文档',
              resetButtonTitle: '清空搜索',
              footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
            }
          } }
        }
      }
    },

    i18nRouting:true,

    sidebar: sidebar,

    socialLinks: [
      { icon: 'github', link: 'https://github.com/MinecraftFunctionPlusPlus/MCFPP' }
    ]
  },
  
  locales: {
    zh: {
      label: '简体中文',
      lang: 'zh',
      link: '/zh/',
      themeConfig: {
        nav: navigation('zh'),
        outline: { label: '本页目录' },
        sidebarMenuLabel: '文档目录',
        returnToTopLabel: '返回顶部',
        langMenuLabel: '切换语言',
        skipToContentLabel: '跳到正文',
        docFooter: { prev: '上一篇', next: '下一篇' }
      }
    },
    en : {
      label: 'English',
      lang: 'en',
      link: '/en/'
    }
  },

  vite: {
    resolve: { alias: [{ find: /^@mcfpp\/dsb-worker(?=\?|$)/, replacement: sandboxWorker }] },
    optimizeDeps: {
      // 预先处理懒加载 SDK，避免首次运行时才发现依赖而触发页面刷新。
      include: ['@datapack-sandbox/vitepress-playground'],
      exclude: ['@mcfpp/dsb-worker?worker&url']
    },
    worker: { format: 'es' }
  },

  markdown: {
    theme: codeTheme,
    languages: codeLanguages,
    codeTransformers: [transformerApiHover(addStdlibReference(
      loadCatalogs(fileURLToPath(new URL('../assets/api/', import.meta.url))),
      stdlibReference,
    ), {
      translations: loadLocalizations(fileURLToPath(new URL('../assets/api-i18n/', import.meta.url))),
      analysis: loadSnippetAnalysis(fileURLToPath(new URL('../assets/api-analysis/kotlin.json', import.meta.url))),
    })],

    lineNumbers: true,

    shikiSetup: async (shiki) => {
      await shiki.loadLanguage(...codeLanguages)
    }
  }
})
