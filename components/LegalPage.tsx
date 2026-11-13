import Link from 'next/link'
import { inline, type LegalDoc } from '@/lib/legal'
import { links } from '@/lib/links'
import { Toc } from './Toc'

// A legal document laid out to be read: what it is and when it changed, a contents
// list that follows you on a wide screen and folds away on a phone, numbered sections
// you can link to, tables that scroll inside their own box, and who to write to.
export function LegalPage({ doc, intro, other }: { doc: LegalDoc; intro: string; other: { href: string; label: string } }) {
  return (
    <main className="legal">
      <section className="wrap legal-hero">
        <span className="tag">Legal</span>
        <h1 className="h2 rise"><span>{doc.title.replace(/^Zome /, '')}</span></h1>
        <p className="lead fade">{intro}</p>
        <div className="legal-meta fade">
          <span><b>Last updated</b>{doc.updated}</span>
          <span><b>Who we are</b>Zome Lab Technology Ltd, RC 9907281, Lagos</span>
          <span><b>Law</b>Federal Republic of Nigeria</span>
        </div>
      </section>
      <div className="wrap legal-body">
        <Toc items={doc.toc} />
        <article className="doc">
          {doc.blocks.map((b, i) => {
            switch (b.kind) {
              case 'h2': return <h2 key={i} id={b.id}><a className="anchor" href={`#${b.id}`} aria-label={`Link to ${b.text}`}>#</a>{b.text}</h2>
              case 'h3': return <h3 key={i} id={b.id}>{b.text}</h3>
              case 'p': return <p key={i}>{inline(b.text, `p${i}`)}</p>
              case 'ul': return <ul key={i}>{b.items.map((it, j) => <li key={j}>{inline(it, `l${i}-${j}`)}</li>)}</ul>
              case 'hr': return <hr key={i} />
              case 'table': return (
                <div key={i} className="table-box" role="region" aria-label="Table" tabIndex={0}>
                  <table>
                    <thead><tr>{b.head.map((c, j) => <th key={j}>{inline(c, `h${i}-${j}`)}</th>)}</tr></thead>
                    <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}>{inline(c, `c${i}-${j}-${k}`)}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              )
            }
          })}
          <aside className="contact-card">
            <span className="tag">Questions</span>
            <p>Write to us and a person will answer within one month. You can also complain to the Nigeria Data Protection Commission at ndpc.gov.ng.</p>
            <div className="contact-rows">
              <span><b>Privacy</b><span className="sel">{links.privacy}</span></span>
              <span><b>Everything else</b><span className="sel">{links.support}</span></span>
            </div>
            <Link className="ulink" href={other.href}>{other.label}</Link>
          </aside>
        </article>
      </div>
    </main>
  )
}
