import { readFileSync } from 'node:fs'
import path from 'node:path'
import Link from 'next/link'
import type { ReactNode } from 'react'

// The legal documents, read at build time from content/ (tools/sync-legal.mjs) and
// drawn with the few kinds of block they use: headings, paragraphs, lists (with
// continuation lines), tables, rules, and inline bold, italics, code and links.

export type Block =
  | { kind: 'h2' | 'h3'; text: string; id: string }
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'hr' }

export type LegalDoc = { title: string; updated: string; meta: string[]; blocks: Block[]; toc: { id: string; text: string }[] }

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export type LegalFile = 'TERMS-OF-SERVICE.md' | 'PRIVACY-POLICY.md' | 'MERCHANT-SERVICES-AGREEMENT.md' | 'ORGANISATION-AGREEMENT.md'

export function loadLegal(file: LegalFile): LegalDoc {
  // The company's registration number is left off the website (owner, 13 November
  // 2026); the documents themselves, as the apps show them, keep it.
  const md = readFileSync(path.join(process.cwd(), 'content', file), 'utf8')
    .replace(/,? under number RC \d+/g, '')
    .replace(/ with registration number RC \d+/g, '')
    .replace(/\s*\(RC \d+\)/g, '')
  const lines = md.split('\n')
  let title = '', updated = ''
  const meta: string[] = []
  const blocks: Block[] = []
  let para: string[] = [], list: string[] = [], table: string[][] = []
  let inHeader = true
  const flush = () => {
    if (para.length) { const text = para.join(' '); if (inHeader) meta.push(text); else blocks.push({ kind: 'p', text }); para = [] }
    if (list.length) { blocks.push({ kind: 'ul', items: list }); list = [] }
    if (table.length) {
      const [head, ...rows] = table.filter(r => !r.every(c => /^:?-+:?$/.test(c)))
      blocks.push({ kind: 'table', head, rows }); table = []
    }
  }
  for (const raw of lines) {
    const line = raw.trimEnd()
    if (!line.trim()) { flush(); continue }
    if (line.startsWith('# ')) { title = line.slice(2).trim(); continue }
    const up = /^\*\*Last updated:\s*(.+?)\*\*$/.exec(line.trim())
    if (up) { updated = up[1]; continue }
    if (line === '---') { flush(); if (inHeader) { inHeader = false } else blocks.push({ kind: 'hr' }); continue }
    if (line.startsWith('|')) { if (para.length || list.length) flush(); table.push(line.slice(1, -1).split('|').map(c => c.trim())); continue }
    const h = /^(#{2,3}) (.+)$/.exec(line)
    if (h) { flush(); inHeader = false; const text = h[2].trim(); blocks.push({ kind: h[1].length === 2 ? 'h2' : 'h3', text, id: slug(text) }); continue }
    if (line.startsWith('- ')) { if (para.length || table.length) flush(); list.push(line.slice(2)); continue }
    if (list.length && /^\s+\S/.test(raw)) { list[list.length - 1] += ' ' + line.trim(); continue }
    if (list.length || table.length) flush()
    para.push(line.trim())
  }
  flush()
  const toc = blocks.flatMap(b => (b.kind === 'h2' ? [{ id: b.id, text: b.text }] : []))
  return { title, updated, meta, blocks, toc }
}

const DOC_LINKS: Record<string, string> = { 'PRIVACY-POLICY.md': '/privacy', 'TERMS-OF-SERVICE.md': '/terms' }

/** Bold, italics, code and links inside a line. */
export function inline(text: string, key = 'i'): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0, m: RegExpExecArray | null, i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const k = `${key}-${i++}`
    if (m[1]) out.push(<strong key={k}>{inline(m[1], k)}</strong>)
    else if (m[2]) out.push(<em key={k}>{m[2]}</em>)
    else if (m[3]) out.push(<code key={k}>{m[3]}</code>)
    else {
      const href = DOC_LINKS[m[5]] ?? m[5]
      out.push(href.startsWith('/') ? <Link key={k} href={href}>{m[4]}</Link> : <a key={k} href={href} rel="noopener noreferrer">{m[4]}</a>)
    }
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}
