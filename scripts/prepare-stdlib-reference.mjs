import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { referenceNotes, intrinsics } from './stdlib-reference-notes.mjs'
import { zh as translationsZh, en as translationsEn } from './api-doc-translations.mjs'
import { zh as publicZh, en as publicEn } from './api-doc-translations-public.mjs'
import { zh as referenceZh, en as referenceEn, clarifiedZh } from './stdlib-reference-translations.mjs'
import { referenceAnchor } from '../docs/.vitepress/components/api-hover/reference.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const snapshot = resolve(root, 'docs/assets/stdlib-reference.json')
const compiler = resolve(process.argv.slice(2).find(arg => !arg.startsWith('--')) ?? resolve(root, '../MCFPP'))
const check = process.argv.includes('--check')
const importSource = process.argv.includes('--import')
const callable = new Set(['function', 'native', 'inline', 'const-function', 'extension', 'macro', 'operator', 'constructor', 'factory'])
const json = async file => JSON.parse(await readFile(file, 'utf8'))
const order = (a, b) => a.localeCompare(b, 'en')
const cleanType = type => type?.replace(/\s+/g, '')
const matchKey = s => JSON.stringify([s.namespace, s.owner ?? '', s.name,
  (s.readonlyParameters ?? []).map(p => cleanType(p.type)).join(','),
  s.parameters.map(p => cleanType(p.type)).join(',')])
const isBody = s => Boolean(s?.markdown?.trim())
const escapeHeading = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const safeMarkdown = text => text.split(/(`+[^`]*`+)/).map((part, i) => i % 2 ? part :
  part.replaceAll('<', '&lt;').replaceAll('{{', '&#123;&#123;')).join('')

function constructorDescription(symbol, construction) {
  const owner = '`' + symbol.owner + '`'
  if (construction === 'entity') return [
    `准备 ${owner} 的生成配置。传给构造函数的 NBT 会保存到模板中。用 \`summon\` 生成实体。`,
    `Prepares the settings for a ${owner} template. The constructor stores the supplied NBT. Call \`summon\` to create the entity.`,
  ]
  if (construction === 'defaults') return [
    `用字段的初始值创建一个 ${owner} 对象。可用 \`${symbol.owner}()\` 调用。`,
    `Creates a ${owner} value from its field defaults. Call it as \`${symbol.owner}()\`.`,
  ]
}

async function importLibrary() {
  const docs = resolve(compiler, 'build/docs')
  const [library, providers, oldCatalog, oldEnglish] = await Promise.all([
    json(resolve(docs, 'stdlib-api.json')),
    json(resolve(docs, 'stdlib-providers.json')),
    json(resolve(root, 'docs/assets/api/mcfpp-stdlib.json')),
    json(resolve(root, 'docs/assets/api-i18n/en.json')),
  ])
  const oldByKey = new Map(oldCatalog.symbols.map(s => [matchKey(s), s]))
  const implementations = new Map()
  for (const item of providers.symbols) {
    if (item.kind !== 'function') continue
    // Top-level standard commands share the Kotlin @file:JvmName("StdCommands") facade.
    const owner = item.owner?.replaceAll('.', '$') ??
      (item.namespace === 'top.mcfpp.mni.minecraft' ? 'StdCommands' : undefined)
    if (!owner) continue
    const key = `${item.namespace}.${owner}#${item.name}`
    const matches = implementations.get(key) ?? []
    matches.push(item)
    implementations.set(key, matches)
  }
  // The export includes declarations that cannot be called, e.g. NBT schemas and enum members.
  const types = []
  const members = new Map()
  for (const { symbol, sourceSignature } of library.entries) {
    if (callable.has(symbol.kind)) continue
    const { namespace, name, owner, kind, signature } = symbol
    const key = namespace + ':' + (owner ?? name)
    if (!members.has(key)) members.set(key, [])
    if (owner) members.get(key).push(sourceSignature || signature)
    else types.push({ namespace, name, kind, declaration: sourceSignature || signature, members: members.get(key) })
  }
  const items = library.entries.filter(({ symbol }) => callable.has(symbol.kind))
  const entries = items.map(({ symbol: s, provider, origin, sourceSignature, construction }) => {
    const matches = implementations.get(provider)
    const implementation = matches?.length === 1 ? matches[0] : undefined
    const old = oldByKey.get(matchKey(s))
    const note = referenceNotes[provider] ?? referenceNotes[`${s.namespace}:${s.owner ? s.owner + '.' : ''}${s.name}`]
    const authored = note ?? (isBody(old) ? [old.markdown, oldEnglish.symbols[old.id]?.markdown] : undefined)
    const rawBody = s.markdown?.trim() || implementation?.markdown?.trim()
    const sourceBody = rawBody?.replace(/\s*Publishes\s+the\s+command\s+result\s+and\s+success\s+status\s+through\s+context\./g,
      s.returnType === 'CommandResult' ? ' Returns the command result.' : '')
    const bodyKey = sourceBody?.replace(/\s+/g, ' ')
    const lookup = bodyKey?.replace(/ Returns the command result\.$/, '')
    const localizedZh = referenceZh[lookup]
    const resultNote = bodyKey !== lookup && localizedZh && s.returnType === 'CommandResult' ? '返回命令结果。' : ''
    const tags = s.tags.length ? s.tags : (implementation?.tags ?? []).filter(tag => tag.name !== 'param' || s.parameters.some(p => p.name === tag.subject))
    const fallback = sourceBody
      ? [clarifiedZh[bodyKey] ?? (localizedZh ? localizedZh + resultNote : undefined)
          ?? translationsZh[sourceBody] ?? publicZh[sourceBody] ?? sourceBody,
        referenceEn[bodyKey] ?? translationsEn[sourceBody] ?? publicEn[sourceBody] ?? sourceBody]
      : constructorDescription(s, construction)
    const zh = authored?.[0] || fallback?.[0]
    const en = authored?.[1] || fallback?.[1] || zh
    const source = origin ?? (implementation && { file: 'src/main/kotlin/' + implementation.source.file, line: implementation.source.line })
    const { id, namespace, owner, name, kind, access } = s
    const signature = sourceSignature || s.signature.replaceAll('context.position', 'ContextPosition').replaceAll(': Type>', ': type>')
      .replace('path<p0: type>', 'path<U>').replace('view<p0: type>', 'view<S>')
    // These provider exports omit the list receiver. Share its reference section with the other list operations.
    const listMacro = provider?.startsWith('top.mcfpp.mni.CollectionMacros#')
    return { id, namespace, owner: owner ?? s.receiver ?? (listMacro ? 'list<E> / ImmutableList<E>' : null), name, kind, signature, access, zh, en,
      parameters: s.parameters, readonlyParameters: s.readonlyParameters, returnType: s.returnType, receiver: s.receiver,
      ...(tags.length ? { tags } : {}), ...(source ? { source } : {}), ...(provider ? { provider } : {}) }
  })
  const active = new Set(entries.map(entry => `${entry.namespace}|${entry.owner ?? ''}|${entry.name}`))
  entries.push(...intrinsics.filter(entry => !active.has(`${entry.namespace}|${entry.owner ?? ''}|${entry.name}`)))
  const missing = entries.filter(entry => !entry.zh || !entry.en || entry.zh === entry.en)
  await writeFile(resolve(docs, 'stdlib-doc-gaps.json'), JSON.stringify(missing, null, 2) + '\n')
  console.log(`${entries.length} public/protected call signatures, ${missing.length} without a description in both languages`)
  if (missing.length) {
    console.error('Add descriptions for the entries listed in build/docs/stdlib-doc-gaps.json.')
    process.exitCode = 1
  }
  return { schemaVersion: 1, target: library.target, entries, types }
}

const catalogue = importSource ? await importLibrary() : await json(snapshot)
if (catalogue.schemaVersion !== 1 || !catalogue.entries.length) throw new Error('Invalid standard library reference snapshot')
if (process.exitCode) process.exit(process.exitCode)

async function publish(path, content) {
  const normalized = content.replaceAll('\r\n', '\n')
  if (check) {
    const current = await readFile(path, 'utf8').catch(() => undefined)
    if (current?.replaceAll('\r\n', '\n') !== normalized)
      throw new Error(`Reference page is stale: ${path}. Run pnpm docs:reference.`)
  } else {
    await mkdir(dirname(path), { recursive: true })
    await writeFile(path, normalized)
  }
}

const groups = new Map()
const ids = new Set()
for (const entry of catalogue.entries) {
  if (ids.has(entry.id)) throw new Error(`Duplicate reference entry: ${entry.id}`)
  ids.add(entry.id)
  if (!/^mcfpp(?:\.[a-z][a-z0-9]*)+$/.test(entry.namespace)) throw new Error(`Invalid reference namespace: ${entry.namespace}`)
  if (!entry.zh?.trim() || !entry.en?.trim()) throw new Error(`Missing description: ${entry.signature}`)
  const entries = groups.get(entry.namespace) ?? []
  entries.push(entry)
  groups.set(entry.namespace, entries)
}

const guides = {
  'mcfpp.lang': ['../../quickstart/advanced/collections', '用回调计算奖励', 'Calculate rewards with list callbacks'],
  'mcfpp.math': ['../../quickstart/minecraft/vectors', '计算位移与旋转', 'Compute movement and rotation'],
  'mcfpp.minecraft': ['../stdlib/game', '管理记分项、队伍与时间', 'Manage objectives, teams and time'],
  'mcfpp.minecraft.entity': ['../../quickstart/minecraft/entity-templates', '生成实体与保存状态', 'Summon entities and store state'],
  'mcfpp.minecraft.item': ['./mcfpp.minecraft.item#itempredicate', '物品数量与组件条件', 'Item counts and component tests'],
  'mcfpp.minecraft.other': ['../../quickstart/minecraft/commands', '选择方块状态与区域命令', 'Choose block states and region commands'],
  'mcfpp.minecraft.predicates': ['./mcfpp.minecraft.std#fillreplace', '按方块条件替换', 'Filter blocks for replacement'],
  'mcfpp.minecraft.resource': ['../../quickstart/minecraft/commands', '用物品 ID 发奖励', 'Give a reward by item ID'],
  'mcfpp.minecraft.std': ['../../quickstart/minecraft/commands', '读取命令结果', 'Read command results'],
}
const captions = {
  en: { title: 'Standard library reference', usage: 'Namespace functions', source: 'Source', implementation: 'Implementation', args: 'Parameters', returns: 'Returns', protected: 'Protected member' },
  zh: { title: '标准库参考', usage: '命名空间函数', source: '源码', implementation: '实现', args: '参数', returns: '返回值', protected: '子模板可用' },
}
const header = '<!-- Generated by pnpm docs:reference. -->\n\n'
for (const locale of ['zh', 'en']) {
  const isChinese = locale === 'zh'
  const labels = captions[locale]
  const directory = resolve(root, `docs/${locale}/api/reference`)
  const namespaceNames = [...groups.keys()].sort(order)
  const pages = new Set(['index.md', ...namespaceNames.flatMap(name => [name + '.md', name + '.types.md'])])
  for (const old of await readdir(directory).catch(error => error.code === 'ENOENT' ? [] : Promise.reject(error))) {
    if (old.endsWith('.md') && !pages.has(old)) throw new Error(`Remove stale generated reference page: ${resolve(directory, old)}`)
  }
  const intro = isChinese
    ? `这些函数签名来自为 Minecraft ${catalogue.target} 编译的标准库。页面按命名空间和接收者排列，同名函数的各个重载列在一起。可以用站内搜索查找函数名。\n\n调用示例见[标准库和 MNI 指南](../index)。`
    : `These signatures come from the standard library built for Minecraft ${catalogue.target}. Each page groups functions by receiver and lists their overloads together. Use site search to find a function by name.\n\nSee the [API guides](../index) for examples.`
  function guideLink(name) {
    const [path, zh, en] = guides[name] ?? ['../index', 'API 指南', 'API guides']
    return `[${isChinese ? zh : en}](${path})`
  }
  const index = header + `# ${labels.title}\n\n${intro}\n\n` +
    (isChinese ? '| 命名空间与函数 | 类型、字段与枚举 | 用法 |' : '| Namespace and functions | Types, fields and enums | Usage |') +
    '\n| --- | --- | --- |\n' + namespaceNames.map(name =>
      `| [${name}](./${name}.md) | [${isChinese ? '查看声明' : 'Declarations'}](./${name}.types.md) | ${guideLink(name)} |`).join('\n') + '\n'
  await publish(resolve(directory, 'index.md'), index)
  for (const namespace of namespaceNames) {
    const entries = groups.get(namespace).slice().sort((a, b) =>
      order(a.owner ?? '', b.owner ?? '') || order(a.name, b.name) || order(a.signature, b.signature))
    const owners = entries.reduce((map, entry) => {
      const key = entry.owner ?? ''
      if (!map.has(key)) map.set(key, [])
      map.get(key).push(entry)
      return map
    }, new Map())
    const importStatement = '\u0060import ' + namespace + ':*\u0060'
    const typeTitle = isChinese ? '类型、字段与枚举' : 'Types, fields and enums'
    const all = isChinese ? '[所有命名空间](./)' : '[All namespaces](./)'
    const functions = isChinese ? '函数与重载' : 'Functions and overloads'
    const typeLines = [header.trimEnd(), '', `# ${namespace} · ${typeTitle}`, '',
      `${all} · [${functions}](./${namespace}.md) · ${guideLink(namespace)}`, '',
      isChinese
        ? `用 ${importStatement} 导入。以下列出模板、单例、枚举及其直接声明的公开字段或成员。字段名区分大小写。类型后的 \`?\` 表示可缺失。父模板的字段可在对应父类型下查找。`
        : `Use ${importStatement}. These are templates, singletons, enums and their directly declared public fields or members. Field names are case sensitive. A trailing \`?\` marks an optional field. Look up inherited fields under the parent type.`, '']
    for (const type of catalogue.types.filter(t => t.namespace === namespace).sort((a, b) => order(a.name, b.name))) {
      typeLines.push('## ' + escapeHeading(type.name), '', '```text', type.declaration, ...type.members.map(m => '    ' + m), '```', '')
    }
    await publish(resolve(directory, namespace + '.types.md'), typeLines.join('\n'))
    const lines = [header.trimEnd(), '', `# ${namespace}`, '',
      `${all} · [${typeTitle}](./${namespace}.types.md) · ${guideLink(namespace)}`, '',
      isChinese ? `用 ${importStatement} 导入这个命名空间。` : `Import this namespace with ${importStatement}.`, '']
    for (const [owner, entries] of owners) {
      const heading = owner === '实体模板 / Entity template' ? (isChinese ? '实体模板' : 'Entity template') : owner
      lines.push(`## ${escapeHeading(heading || labels.usage)}`, '')
      let previous
      for (const entry of entries) {
        if (entry.name !== previous) {
          lines.push(`<a id="${referenceAnchor(entry)}"></a>`, '')
          lines.push(`### ${escapeHeading(heading ? `${heading}.${entry.name}` : entry.name)}`, '')
          previous = entry.name
        }
        lines.push(`<pre class="mcfpp-reference-signature" v-pre><code>${escapeHeading(entry.signature)}</code></pre>`,
          '', safeMarkdown(entry[locale]), '')
        if (entry.access === 'protected') lines.push(labels.protected + '.', '')
        for (const tag of entry.tags ?? []) {
          const translations = isChinese ? publicZh : publicEn
          const description = translations[tag.content] ?? tag.content
          if (tag.name === 'param') lines.push(`- \`${tag.subject}\` — ${safeMarkdown(description)}`)
          else if (tag.name === 'return') lines.push(`- ${labels.returns} — ${safeMarkdown(description)}`)
        }
        if (lines.at(-1) !== '') lines.push('')
        if (entry.source) lines.push(`${labels.source} \`${entry.source.file}${entry.source.line ? ':' + entry.source.line : ''}\``, '')
        if (!entry.source && entry.provider) lines.push(`${labels.implementation} \`${entry.provider}\``, '')
      }
    }
    await publish(resolve(directory, namespace + '.md'), lines.join('\n'))
  }
}
if (importSource) {
  const temporary = `${snapshot}.${process.pid}.tmp`
  try {
    await writeFile(temporary, JSON.stringify(catalogue, null, 2) + '\n')
    await rename(temporary, snapshot)
  } finally {
    await rm(temporary, { force: true })
  }
}
console.log(`Standard library reference: ${groups.size} namespaces, ${catalogue.entries.length} signatures.`)
