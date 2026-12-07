import { createHash } from 'node:crypto'

export function referenceKey(entry) {
  return [entry.namespace, entry.owner ?? '', entry.name].join(':')
}

export function referenceAnchor(entry) {
  return 'api-' + createHash('sha256').update(referenceKey(entry)).digest('hex').slice(0, 16)
}

export function addStdlibReference(catalogs, { entries }) {
  const links = new Map(entries.map(entry => [referenceKey(entry), `api/reference/${entry.namespace}.html#${referenceAnchor(entry)}`]))
  const linked = Object.fromEntries(Object.entries(catalogs).map(([name, catalog]) => [name, {
    ...catalog,
    symbols: catalog.symbols.map(symbol => {
      const referenceHref = links.get(referenceKey(symbol))
      return referenceHref ? { ...symbol, referenceHref } : symbol
    }),
  }]))
  linked['mcfpp-reference'] = {
    schemaVersion: 1, language: 'mcfpp', title: 'MCFPP standard library',
    symbols: entries.map(entry => ({
      id: entry.id, packageId: 'top.mcfpp:stdlib', kind: entry.kind,
      namespace: entry.namespace, owner: entry.owner, name: entry.name,
      signature: entry.signature, access: entry.access, parameters: entry.parameters ?? [],
      readonlyParameters: entry.readonlyParameters ?? [], returnType: entry.returnType,
      markdown: entry.zh, referenceText: { zh: entry.zh, en: entry.en }, tags: entry.tags ?? [],
      referenceHref: links.get(referenceKey(entry)),
    })),
  }
  return linked
}
