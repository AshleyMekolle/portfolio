import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Diagram from '@/components/Diagram'
import { caseStudies, categories, getCase, type Evidence } from '@/data/projects'

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCase(params.slug)
  if (!c) return {}
  return {
    title: `${c.name}: case study`,
    description: c.tagline,
    alternates: { canonical: `/work/${c.slug}` },
  }
}

const External = ({ href, label }: { href: string; label: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {label}<span className="sr"> (opens in a new tab)</span>
  </a>
)

function EvidenceItem({ e }: { e: Evidence }) {
  switch (e.type) {
    case 'image':
      return (
        <figure className="shot">
          <Image src={e.src} alt={e.alt} width={e.w} height={e.h} sizes="(min-width: 1040px) 976px, 100vw" />
          <figcaption className="small">{e.caption}</figcaption>
        </figure>
      )
    case 'code':
      return (
        <figure>
          <figcaption className="title">{e.title}</figcaption>
          <pre className="code" tabIndex={0} aria-label={e.title}><code>{e.code}</code></pre>
          <p className="small">Source: {e.source}</p>
        </figure>
      )
    case 'table':
      return (
        <figure>
          <figcaption className="title">{e.title}</figcaption>
          <div className="tablewrap" tabIndex={0} role="region" aria-label={e.title}>
            <table className="table">
              <thead><tr>{e.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>
                {e.rows.map((r) => (
                  <tr key={r[0]}>{r.map((cell, j) => (j === 0 ? <th scope="row" key={j}>{cell}</th> : <td key={j}>{cell}</td>))}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small">Source: {e.source}</p>
        </figure>
      )
    case 'link':
      return (
        <div className="card">
          <p className="links"><External href={e.href} label={e.label} /></p>
          <p className="small">{e.note}</p>
        </div>
      )
  }
}

export default function CasePage({ params }: { params: { slug: string } }) {
  const c = getCase(params.slug)
  if (!c) notFound()
  const next = caseStudies[(caseStudies.findIndex((x) => x.slug === c.slug) + 1) % caseStudies.length]
  const cat = categories.find((x) => x.id === c.category)!

  return (
    <article className="wrap case">
      <header className="case__head">
        <p className="links"><Link href="/projects">Back to projects</Link></p>
        <h1>{c.name}</h1>
        <p>{c.tagline}</p>
        <span className="status">{c.status}</span>
      </header>

      {c.hero.kind === 'image' && (
        <figure className="shot">
          <Image src={c.hero.src} alt={c.hero.alt} width={c.hero.w} height={c.hero.h} sizes="(min-width: 1040px) 976px, 100vw" priority />
          <figcaption className="small">{c.hero.caption}</figcaption>
        </figure>
      )}

      <section aria-labelledby="overview">
        <h2 id="overview">Overview</h2>
        <p>{c.summary}</p>
        <div className="box">
          <dl className="facts">
            <div><dt>Problem area</dt><dd>{c.domain}</dd></div>
            <div><dt>Category</dt><dd>{cat.title}</dd></div>
            <div className="wide"><dt>Built with</dt><dd>{c.tech.join(', ')}</dd></div>
            <div className="wide">
              <dt>Links</dt>
              <dd className="links">
                {c.links.repo && <External href={c.links.repo} label="Code" />}
                {c.links.demo && <External href={c.links.demo} label={c.category === 'automation' ? 'Live workflow' : 'Live demo'} />}
                {c.links.extra?.map((l) => <External key={l.href} href={l.href} label={l.label} />)}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-labelledby="problem">
        <h2 id="problem">The problem</h2>
        {c.problem.map((p, i) => <p key={i}>{p}</p>)}
      </section>

      <section aria-labelledby="solution">
        <h2 id="solution">The solution</h2>
        <p>{c.solution.intro}</p>
        <div className="two">
          <div className="card stack">
            <h3>What works</h3>
            <ul className="dots">{c.solution.implemented.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="card stack">
            <h3>Not built yet</h3>
            <ul className="dots">{c.solution.planned.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="architecture">
        <h2 id="architecture">How it fits together</h2>
        <Diagram nodes={c.architecture.nodes} edges={c.architecture.edges} title={`${c.name} architecture`} caption={c.architecture.caption} />
      </section>

      <section aria-labelledby="contribution">
        <h2 id="contribution">What I did</h2>
        <ul className="items">
          {c.contribution.map((x) => (
            <li key={x.area} className="card"><h3>{x.area}</h3><p>{x.text}</p></li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="decisions">
        <h2 id="decisions">Decisions I made</h2>
        <ul className="items">
          {c.decisions.map((d) => (
            <li key={d.title} className="card"><h3>{d.title}</h3><p>{d.body}</p></li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="evidence">
        <h2 id="evidence">Screens, code and results</h2>
        {c.evidence.map((e, i) => <EvidenceItem key={i} e={e} />)}
      </section>

      <section aria-labelledby="status">
        <h2 id="status">Where it stands</h2>
        <p>{c.statusNote}</p>
      </section>

      <section aria-labelledby="lessons">
        <h2 id="lessons">What I learned</h2>
        <div className="items">
          {([
            ['Challenges', c.lessons.challenges],
            ['Lessons', c.lessons.learned],
            ['Limits', c.lessons.limitations],
            ['Next steps', c.lessons.next],
          ] as const).map(([title, list]) => (
            <div key={title} className="box">
              <h3>{title}</h3>
              <ul className="dots">{list.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <p className="center">
        <Link className="pill pill--main" href={`/work/${next.slug}`}>Next: {next.name}</Link>
      </p>
    </article>
  )
}
